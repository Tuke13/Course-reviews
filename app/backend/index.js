const express = require('express')
const app = express()
const port = process.env.PORT || 3000;

const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database(":memory:");

const path = require("path");

db.serialize(() => {
  // Create a table
  db.run(`CREATE TABLE IF NOT EXISTS locations
  (id INTEGER PRIMARY KEY, name TEXT, lat REAL, lng REAL)`);

  // Insert data — the ? placeholders prevent SQL injection
  db.run("INSERT INTO locations (name, lat, lng) VALUES (?, ?, ?)", [
    "Helsinki",
    60.1699,
    24.9384,
  ]);

  db.run("INSERT INTO locations (name, lat, lng) VALUES (?, ?, ?)", [
    "Tampere",
    61.4978,
    23.7610,
  ]);

  app.use(express.static(path.join(__dirname, "public")));

  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  })
})



function getLocations() {
  return new Promise((resolve, reject) => {
    // Query all rows
    db.all("SELECT * FROM locations", [], (err, rows) => {
      if (err) {
        return reject(err);
      }
      resolve(rows);
    });
  })
}

process.on("SIGINT", () => {
  db.close();
  process.exit(0);
});

app.get('/api/locations', async (req, res) => {
  try {
    const result = await getLocations();
    res.json(result);
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
});
