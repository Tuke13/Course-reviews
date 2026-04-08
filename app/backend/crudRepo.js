const path = require("path");
const Joi = require('joi');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Render
});


const commands = {
  findAll: async () => {
    const result = await pool.query('SELECT * FROM reviews WHERE approved = TRUE');
    return result.rows;
  },

  findAllPending: async () => {
    const result = await pool.query('SELECT * FROM reviews WHERE approved = FALSE');
    return result.rows;
  },

  create: async (review) => {
    await pool.query(
      'INSERT INTO reviews (name, stars, topic, credit, site, comment) VALUES ($1, $2, $3, $4, $5, $6)',
      [review.name, review.stars, review.topic, review.credits, review.site, review.comment]
    );
  },

  deleteById: async (id) => {
    const result = await pool.query('DELETE FROM reviews WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw new Error("review not found");
    }
  },

  filter: async (topic) => {
    const result = await pool.query('SELECT * FROM reviews WHERE topic = $1 AND approved = TRUE', [topic]);
    return result.rows;
  },

  approve: async (id) => {
    const result = await pool.query('UPDATE reviews SET approved = TRUE WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw new Error("review not found");
    }
  }
}



// Create table and insert data
async function initDb() {

  await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews
    (id SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL, 
    stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5), 
    topic VARCHAR(255) NOT NULL,
    credit INTEGER NOT NULL,
    site VARCHAR(255) NOT NULL,
    comment TEXT,
    approved Boolean DEFAULT FALSE NOT NULL)
  `);
}

module.exports = commands;
