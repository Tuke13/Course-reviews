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
        {view.name} 
        Stars = {view.stars} 
        Topic = {view.topic} 
        Credits = {view.credit} 
        Site = {view.site} 
        Comment = {view.comment}
        </li>
      ))}
    </ul>
    
  );
}

export default App
