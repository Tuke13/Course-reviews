const path = require("path");
const express = require('express');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const app = express();
const port = process.env.PORT || 3000;


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Render
});

// Create table and insert data
async function initDb() {
  await pool.query(`
    DROP TABLE locations
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews
    (id SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL, 
    stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5), 
    topic VARCHAR(255) NOT NULL,
    credit INTEGER NOT NULL,
    site VARCHAR(255) NOT NULL,
    comment TEXT)
  `);

  await pool.query(
    "INSERT INTO reviews (name, stars, topic, credit, site, comment) VALUES ($1, $2, $3, $4, $5, $6)",
    ["C++ Programmin", 2, "Programming basics", 3, "Metropolia cross-study", "Pretty meh"]
  );

  // await pool.query(`
  //   CREATE TABLE IF NOT EXISTS locations
  //   (id SERIAL PRIMARY KEY, name TEXT, lat REAL, lng REAL)
  // `);

  // await pool.query(`DELETE FROM locations`);

  // await pool.query(
  //   "INSERT INTO locations (name, lat, lng) VALUES ($1, $2, $3)",
  //   ["Helsinki", 60.1699, 24.9384]
  // );

  // await pool.query(
  //   "INSERT INTO locations (name, lat, lng) VALUES ($1, $2, $3)",
  //   ["Tampere", 61.4978, 23.7610]
  // );

  app.use(express.static(path.join(__dirname, "public")));

  app.listen(port, () => {
    console.log(`site up in http://localhost:${port}/`);
  });
}

initDb();

// Query function
async function getReviews() {
  const result = await pool.query("SELECT * FROM reviews");
  return result.rows;
}

process.on("SIGINT", () => {
  db.close();
  process.exit(0);
});

app.get('/api/reviews', async (req, res) => {
  try {
    const result = await getReviews();
    res.json(result);
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
});
