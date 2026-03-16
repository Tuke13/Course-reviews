import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const response = await fetch("/api/reviews");
      const data = await response.json();
      setReviews(data);
    };
    fetchReviews();
  }, []);

  return (
    <ul>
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
    
  );
}

export default App
