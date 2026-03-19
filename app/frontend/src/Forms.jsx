import { useState, useEffect } from 'react'

function Forms({ fetchReviews }) {
  const [cname, setName] = useState("");
  const [stars, setStars] = useState("");
  const [topic, setTopic] = useState("");
  const [credits, setCredits] = useState("");
  const [site, setSite] = useState("");
  const [comment, setComment] = useState("");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    
  }, []);

  function emptyBoxes() {
    setName("");
    setStars("");
    setTopic("");
    setCredits("");
    setSite("");
    setComment("");
  }

  async function handleSubmit() {
    if (cname && stars && topic && credits && site) {
      const review = {
        name: cname, stars: (parseInt(stars)), topic: topic,
        credits: (parseInt(credits)), site: site, comment: comment
      }
      if (validateReview()) {
        try {
          const response = await fetch(`/api/reviews`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(review)
          });
          if (response.ok) {
            fetchReviews();
            emptyBoxes();
          }
        } catch (err) {
          console.error(err);
        }
      }

    } else {
      setProblem(`You need to answer all marked mandatory: *`)
    }
  }

  function validateReview() {
    if (cname.length < 5) {
      setProblem("Course name needs to be atleast 5 characters long");
      setName("");
    } else if (Number.isNaN(credits)) {
      setProblem("Credits needs to be a number");
      setCredits("");
    } else if (credits < 1) {
      setProblem("Credits needs to be over 0");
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