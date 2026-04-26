/**
 * @fileoverview Review submission form component.
 * Handles user input, validation, and submission of new course reviews.
 * @module Forms
 */

import { useState } from 'react'

/**
 * Review submission form component.
 * Validates input and calls handleNewReview on successful submission.
 * @param {function(Review): void} handleNewReview - Callback to submit a new review
 * @returns {JSX.Element}
 */
function Forms({handleNewReview }) {
  /** @type {[string, Function]} Course name */
  const [cname, setName] = useState("");

  /** @type {[string, Function]} Course rating as a string */
  const [stars, setStars] = useState("");

  /** @type {[string, Function]} Selected topic */
  const [topic, setTopic] = useState("");

  /** @type {[string, Function]} Credits value as a string */
  const [credits, setCredits] = useState("");

  /** @type {[string, Function]} Site name where course can be found */
  const [site, setSite] = useState("");

  /** @type {[string, Function]} Optional comment */
  const [comment, setComment] = useState("");

  /** @type {[string, Function]} Validation error message to display in the popup */
  const [problem, setProblem] = useState("");


  /**
   * Clears all form fields back to their initial empty state.
   * @returns {void}
   */
  function emptyBoxes() {
    setName("");
    setStars("");
    setTopic("");
    setCredits("");
    setSite("");
    setComment("");
  }

  /**
   * Validates form fields and submits the review if valid.
   * Shows an error popup if required fields are missing or invalid.
   * @returns {void}
   */
  function handleSubmit() {
    if (cname && stars && topic && credits && site) {
      const review = {
        name: cname, stars: (parseInt(stars)), topic: topic,
        credits: (parseInt(credits)), site: site, comment: comment
      }
      if (validateReview()) {
        handleNewReview(review);
        emptyBoxes();
      }
    } else {
      setProblem(`You need to answer all marked mandatory: *`)
    }
  }

  /**
   * Validates the review fields.
   * Sets an error message and clears the offending field on failure.
   * @returns {boolean} True if all fields are valid, false otherwise
   */
  function validateReview() {
    if (cname.length < 5) {
      setProblem("Course name needs to be atleast 5 characters long");
      setName("");
    } else if (Number.isNaN(credits)) {
      setProblem("Credits needs to be a number");
      setCredits("");
    } else if (credits < 1 && credits >= 30) {
      setProblem("Credits needs to be over 0 and max 30");
      setCredits("");
    } else if (site.length < 4) {
      setProblem("Site name needs to be atleast 4 characters long");
      setSite("");
    } else {
      return true;
    }
    return false;
  }

  return (
    <form>
      <h2>Leave a course review</h2>

      {problem && (
        <div className="overlay" onClick={() => setProblem(null)}>
          <div className='popup' onClick={(e) => e.stopPropagation()}>
            <p>{problem}</p>
            <button onClick={() => setProblem(null)}>Close</button>
          </div>
        </div>
      )}

      <label htmlFor="cname">Course name:</label> <label className='mandatory'>*</label>
      <br />
      <input type="text" id="cname" value={cname}
      onChange={(e) => setName(e.target.value)} />
      <br />
      
      <label htmlFor="stars">Stars:</label> <label className='mandatory'>*</label>
      <br />
      
      <label htmlFor="star1" className="starLabel">1</label>
      <label htmlFor="star2" className="starLabel">2</label>
      <label htmlFor="star3" className="starLabel">3</label>
      <label htmlFor="star4" className="starLabel">4</label>
      <label htmlFor="star5" className="starLabel">5</label>
      <br />
      <input type="radio" id="star1" name="stars" value="1"
        checked={stars === "1"} onChange={(e) => setStars(e.target.value)} />
      <input type="radio" id="star2" name="stars" value="2"
        checked={stars === "2"} onChange={(e) => setStars(e.target.value)} />
      <input type="radio" id="star3" name="stars" value="3"
        checked={stars === "3"} onChange={(e) => setStars(e.target.value)} />
      <input type="radio" id="star4" name="stars" value="4"
        checked={stars === "4"} onChange={(e) => setStars(e.target.value)} />
      <input type="radio" id="star5" name="stars" value="5"
        checked={stars === "5"} onChange={(e) => setStars(e.target.value)} />
      <br />

      <label htmlFor="topic">Topic:</label> <label className='mandatory'>*</label>
      <br />
      <select value={topic} onChange={(e) => setTopic(e.target.value)}>
        <option value="">Select topic</option>
        <option value="Programming">Programming</option>
        <option value="UI">UI</option>
        <option value="Ai">AI</option>
      </select>
      <br />

      <label htmlFor="credits">Credits:</label> <label className='mandatory'>*</label>
      <br />
      <input type="text" id="credits" value={credits}
      onChange={(e) => setCredits(e.target.value)} />
      <br />

      <label htmlFor="site">Site:</label> <label className='mandatory'>*</label>
      <br />
      <input type="text" id="site" value={site}
      onChange={(e) => setSite(e.target.value)} />
      <br />

      <label htmlFor="comment">Comment:</label>
      <br />
      <input type="text" id="comment" value={comment}
      onChange={(e) => setComment(e.target.value)} />
      <br />
      <br />
      <input type="button" value="Send" onClick={handleSubmit} />
    </form>
  );
}

export default Forms