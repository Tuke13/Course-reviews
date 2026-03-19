import { useState, useEffect } from 'react'
import Forms from './Forms'

function App() {
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    const response = await fetch("/api/reviews");
    const data = await response.json();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className='grid'>
      <Forms fetchReviews={fetchReviews} />
      <ul className="reviews-grid">
        {reviews.map((view) => (
          <li key={view.id}>
            <div> {view.name} </div>
            <div> Stars: {view.stars} </div>
            <div> Topic: {view.topic} </div>
            <div> Credits: {view.credit} </div>
            <div> Site: {view.site} </div>
            <div> Comment: {view.comment} </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App
