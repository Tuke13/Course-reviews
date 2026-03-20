import { useState, useEffect } from 'react'
import Forms from './Forms'

function App() {
  const [reviews, setReviews] = useState([]);
  const [pending, setPending] = useState([]);

  const fetchReviews = async () => {
    const response = await fetch("/api/reviews");
    const data = await response.json();
    setReviews(data);
  };

  const handleNewReview = (review) => {
    const tmpPending = { ...review, id: Date.now() };
    setPending(prev => [...prev, {...tmpPending}]);
    console.log(tmpPending);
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

  return (
    <div className='grid'>
      <Forms handleNewReview={handleNewReview} />

      <h3>Published reviews</h3>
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
