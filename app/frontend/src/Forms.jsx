import { useState, useEffect } from 'react'

function Forms() {
  const [cname, setName] = useState("");
  const [stars, setStars] = useState("");
  const [topic, setTopic] = useState("");
  const [credits, setCredits] = useState("");
  const [site, setSite] = useState("");
  const [comment, setComment] = useState("");

  useEffect(() => {
  }, []);

  function handleSubmit() {

  }

  return (
    <form>
      <h2>Leave a course review</h2>

      <label htmlFor="cname">Course name:</label> <label class='mandatory'>*</label>
      <br />
      <input type="text" id="cname" value={cname}
      onChange={(e) => setName(e.target.value)} />
      <br />
      
      <label htmlFor="stars">Stars:</label> <label class='mandatory'>*</label>
      <br />
      
      <label htmlFor="star1" class="starLabel">1</label>
      <label htmlFor="star2" class="starLabel">2</label>
      <label htmlFor="star3" class="starLabel">3</label>
      <label htmlFor="star4" class="starLabel">4</label>
      <label htmlFor="star5" class="starLabel">5</label>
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

      <label htmlFor="topic">Topic:</label> <label class='mandatory'>*</label>
      <br />
      <select value={topic} onChange={(e) => setTopic(e.target.value)}>
        <option value="">Select topic</option>
        <option value="Programming">Programming</option>
        <option value="UI">UI</option>
        <option value="Ai">AI</option>
      </select>
      <br />

      <label htmlFor="credits">Credits:</label> <label class='mandatory'>*</label>
      <br />
      <input type="text" id="credits" value={credits}
      onChange={(e) => setCredits(e.target.value)} />
      <br />

      <label htmlFor="site">Site:</label> <label class='mandatory'>*</label>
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