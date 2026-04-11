import { useState, useEffect, useRef } from 'react';
import Forms from './Forms';

function App() {
  const [reviews, setReviews] = useState([]);
  const [pending, setPending] = useState([]);
  const [topic, setTopic] = useState("");
  const [adminRight, setAdminRight] = useState(false);

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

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
        setPending(prev => prev.filter(view => view.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  }

  const reject = (id) => {
    deleteReview(id);
    setPending(prev => prev.filter(view => view.id !== id));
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

  const signIn = async (username, password) => {
    usernameRef.current.value = null;
    passwordRef.current.value = null;
    const response = await fetch('/api/reviews/login', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json();
    if (data.success) {
      setAdminRight(true);
    } else {
      alert('Wrong username or password');
    }
  }

  const signOut = () => {
    setAdminRight(false);
  }

  useEffect(() => {
    fetchReviews();
    fetchPendingReviews();
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [topic]);

  return (
    <>
      {!adminRight && (
        <div>
          <label htmlFor="UserName">Username</label>
          <br />
          <input type="text" id="UserName" ref={usernameRef} />
          <br />
          <label htmlFor="Password">Password</label>
          <br />
          <input type="password" id="Password" ref={passwordRef} />
          <br />
          <button onClick={() => signIn(usernameRef.current.value, passwordRef.current.value)}>Sign in</button>
        </div>
      )}
      {adminRight && (
        <div>
          <button onClick={() => signOut()}>Sign out</button>
        </div>
      )}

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
              {adminRight && (
                <button onClick={() => { deleteReview(view.id) }}>Delete</button>
              )}
            </li>
          ))}
        </ul>

        {adminRight && (
          <div>
            <h3>Pending</h3>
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
              })}
            </ul>
          </div>
        )}
      </div>
    </>
  );

}

export default App
