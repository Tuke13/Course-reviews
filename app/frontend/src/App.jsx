import { useState, useEffect } from 'react'
import Forms from './Forms'

function App() {
  const [reviews, setReviews] = useState([]);
  const [pending, setPending] = useState([]);
  const [topic, setTopic] = useState("");

  const fetchReviews = async () => {
    let response;
    console.log(topic);
    if (topic) {
      response = await fetch(`/api/reviews/${topic}`);
    } else {
      response = await fetch("/api/reviews");
    }
    const data = await response.json();
    setReviews(data);
  };

  const handleNewReview = (review) => {
    const tmpPending = { ...review, id: Date.now() };
    setPending(prev => [...prev, {...tmpPending}]);
  }

  const approve = async (review) => {
    const { id, ...reviewData } = review;
    try {
      const response = await fetch(`/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reviewData)
      });
      if (response.ok) {
        fetchReviews();
        setPending(prev => prev.filter(view => view.id !== review.id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const reject = (review) => {
    setPending(prev => prev.filter(view => view.id !== review.id));
  }

  const deleteReview = async (review) => {
    try {
      const id = review.id;
      const response = await fetch(`/api/reviews/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        fetchReviews();
      }
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
  }, [pending]);

  useEffect(() => {
    fetchReviews();
  }, [topic]);

  return (
    <div className='grid'>
      <Forms handleNewReview={handleNewReview} />

      <div>
        <h3>Published reviews</h3>
        <br />
        <h4>Filter by Topic</h4>
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">All</option>
          <option value="Programming">Programming</option>
          <option value="UI">UI</option>
          <option value="Ai">AI</option>
        </select>
        <br />
      </div>
      
      <ul className="reviews-grid">
        {reviews.map((view) => (
          <li key={view.id}>
            <div> {view.name} </div>
            <div> Stars: {view.stars} </div>
            <div> Topic: {view.topic} </div>
            <div> Credits: {view.credit} </div>
            <div> Site: {view.site} </div>
            <div> Comment: {view.comment} </div>
            <button onClick={() => {deleteReview(view)}}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Pending</h3>
      {pending && (
        <ul className="reviews-grid">
        {pending.map((view) => {
          console.log(view);
          return (
          <li key={view.id}>
            <div> {view.name} </div>
            <div> Stars: {view.stars} </div>
            <div> Topic: {view.topic} </div>
            <div> Credits: {view.credit} </div>
            <div> Site: {view.site} </div>
            <div> Comment: {view.comment} </div>
            <button onClick={() => approve(view)}>Accept</button>
            <button onClick={() => reject(view)}>Reject</button>
          </li>
          );
        }
        )}
      </ul>
      )}
    </div>
  );
}

export default App
