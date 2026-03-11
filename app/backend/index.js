const path = require("path");
const express = require('express');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const app = express();
const port = process.env.PORT || 3000;


// const sqlite3 = require("sqlite3").verbose();
// const db = new sqlite3.Database(":memory:");
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Render
});

// Create table and insert data
async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS locations
    (id SERIAL PRIMARY KEY, name TEXT, lat REAL, lng REAL)
  `);

  await pool.query(`DELETE FROM locations`);

  await pool.query(
    "INSERT INTO locations (name, lat, lng) VALUES ($1, $2, $3)",
    ["Helsinki", 60.1699, 24.9384]
  );

  await pool.query(
    "INSERT INTO locations (name, lat, lng) VALUES ($1, $2, $3)",
    ["Tampere", 61.4978, 23.7610]
  );

  app.use(express.static(path.join(__dirname, "public")));

  app.listen(port, () => {
    console.log(`site up in http://localhost:${port}/`);
  });
}

initDb();

// Query function
async function getLocations() {
  const result = await pool.query("SELECT * FROM locations");
  return result.rows;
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
