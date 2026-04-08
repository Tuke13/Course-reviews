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

  const fetchPendingReviews = async () => {
    const response = await fetch("/api/reviews/pending");
    const data = await response.json();
    setPending(data);
  };

  const approve = async (id) => {
    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: "PATCH"
      });
      if (response.ok) {
        fetchReviews();
        fetchPendingReviews();
        setPending(prev => prev.filter(view => view.id !== review.id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const reject = (review) => {
    deleteReview(review.id);
    setPending(prev => prev.filter(view => view.id !== review.id));
  }

  const handleNewReview = async (review) => {
    try {
      const response = await fetch(`/api/reviews/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(review)
      });
      if (response.ok) {
        fetchPendingReviews();
      }
    } catch (err) {
      console.error(err);
    }
  }

  const deleteReview = async (id) => {
    try {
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
    fetchPendingReviews();
  }, []);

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
            <button onClick={() => {deleteReview(view.id)}}>Delete</button>
          </li>
        ))}
      </ul>

      <h3>Pending</h3>
      {pending && (
        <ul className="reviews-grid">
        {pending.map((view) => {
          return (
          <li key={view.id}>
            <div> {view.name} </div>
            <div> Stars: {view.stars} </div>
            <div> Topic: {view.topic} </div>
            <div> Credits: {view.credit} </div>
            <div> Site: {view.site} </div>
            <div> Comment: {view.comment} </div>
            <button onClick={() => approve(view.id)}>Accept</button>
            <button onClick={() => reject(view.id)}>Reject</button>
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
