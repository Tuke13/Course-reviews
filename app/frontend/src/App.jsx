/**
 * @fileoverview Root application component.
 * Manages reviews, admin authentication, and topic filtering.
 * @module App
 */

import { useState, useEffect, useRef } from 'react';
import Forms from './Forms';

/**
 * @typedef {Object} Review
 * @property {number} id - Review ID
 * @property {string} name - Course name
 * @property {number} stars - Course rating
 * @property {string} topic - Course topic
 * @property {number} credit - Course credits
 * @property {string} site - Where course can be found
 * @property {string} [comment] - Optional comment
 * @property {boolean} approved - Approval status
 */

/**
 * Root application component.
 * Handles fetching, creating, approving, and deleting reviews,
 * as well as admin login/logout and topic filtering.
 * @returns {JSX.Element}
 */
function App() {
  /** @type {[Review[], Function]} Approved reviews */
  const [reviews, setReviews] = useState([]);

  /** @type {[Review[], Function]} Reviews pending approval */
  const [pending, setPending] = useState([]);

  /** @type {[string, Function]} Currently selected topic filter */
  const [topic, setTopic] = useState("");

  /** @type {[boolean, Function]} Whether the user has admin rights */
  const [adminRight, setAdminRight] = useState(false);

  /** @type {import('react').RefObject<HTMLInputElement>} Ref for the username input */
  const usernameRef = useRef(null);

  /** @type {import('react').RefObject<HTMLInputElement>} Ref for the password input */
  const passwordRef = useRef(null);

  /**
  * Fetches approved reviews, optionally filtered by topic.
  * @async
  * @returns {Promise<void>}
  */
  const fetchReviews = async () => {
    let response;
    if (topic) {
      response = await fetch(`/api/reviews/${topic}`);
    } else {
      response = await fetch("/api/reviews");
    }
    const data = await response.json();
    setReviews(data);
  };

  /**
   * Fetches all reviews pending approval.
   * @async
   * @returns {Promise<void>}
   */
  const fetchPendingReviews = async () => {
    const response = await fetch("/api/reviews/pending");
    const data = await response.json();
    setPending(data);
  };

  /**
   * Approves a pending review by its ID and refreshes both lists approved and pending.
   * @async
   * @param {number} id - The ID of the review to approve
   * @returns {Promise<void>}
   */
  const approve = async (id) => {
    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: "PATCH"
      });
      if (response.ok) {
        fetchReviews();
        fetchPendingReviews();
      }
    } catch (err) {
      console.error(err);
    }
  }

  /**
   * Rejects a pending review by deleting it.
   * @param {number} id - The ID of the review to reject
   * @returns {void}
   */
  const reject = (id) => {
    deleteReview(id);
  }

  /**
   * Submits a new review to the API and refreshes the pending list.
   * @async
   * @param {Review} review - The review data to submit
   * @returns {Promise<void>}
   */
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

  /**
   * Deletes a review by its ID and refreshes both lists, approved and pending.
   * @async
   * @param {number} id - The ID of the review to delete
   * @returns {Promise<void>}
   */
  const deleteReview = async (id) => {
    try {
      const response = await fetch(`/api/reviews/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        fetchReviews();
        fetchPendingReviews();
      }
    } catch (err) {
      console.error(err);
    }
  }

  /**
   * Authenticates the user with the given credentials.
   * Clears the input fields after submission.
   * @async
   * @param {string} username - Given username
   * @param {string} password - Given password
   * @returns {Promise<void>}
   */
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

  /**
   * Revokes admin rights for the current session.
   * @returns {void}
   */
  const signOut = () => {
    setAdminRight(false);
  }

  /**
   * Fetch reviews and pending reviews on mount
   */
  useEffect(() => {
    fetchReviews();
    fetchPendingReviews();
  }, []);

  /**
   * Re-fetch reviews when the topic filter changes
   */
  useEffect(() => {
    fetchReviews();
  }, [topic]);

  return (
    <>
      <div className='grid'>
        <div className="left-column">
          <div className="auth">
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
          </div>
        </div>
      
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
        </div>

        {adminRight && (
          <div>
            <h3>Pending</h3>
            <br />
            <ul className="reviews-grid">
              {pending.map((view) => {
                return (
                  <li key={view.id} className="pending-item">
                    <div className="pending-info">
                      <div> {view.name} </div>
                      <div> Stars: {view.stars} </div>
                      <div> Topic: {view.topic} </div>
                      <div> Credits: {view.credit} </div>
                      <div> Site: {view.site} </div>
                      <div> Comment: {view.comment} </div>
                    </div>
                    <div className="pending-actions">
                    <button onClick={() => approve(view.id)}>Accept</button>
                    <button onClick={() => reject(view.id)}>Reject</button>
                    </div>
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
