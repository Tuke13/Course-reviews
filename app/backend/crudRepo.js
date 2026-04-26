/**
 * @fileoverview PostgreSQL database repository for reviews.
 * Provides CRUD operations and database initialization.
 * @module crudRepo
 */

const path = require("path");
const Joi = require('joi');
const { Pool } = require('pg');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

/**
 * PostgreSQL connection pool.
 * Uses DATABASE_URL from environment variables.
 */
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false } // required for Render
});

/**
 * @typedef {Object} Review
 * @property {number} id - Auto-incremented primary key
 * @property {string} name - Course name
 * @property {number} stars - Course rating
 * @property {string} topic - Course topic
 * @property {number} credit - Credits for course
 * @property {string} site - Where course can be found
 * @property {string} [comment] - Optional comment
 * @property {boolean} approved - Whether the review has been approved
 */

const commands = {
  /**
   * Retrieves all approved reviews.
   * @async
   * @returns {Promise<Review[]>} List of approved reviews
   */
  findAll: async () => {
    const result = await pool.query('SELECT * FROM reviews WHERE approved = TRUE');
    return result.rows;
  },

  /**
   * Retrieves all reviews pending approval.
   * @async
   * @returns {Promise<Review[]>} List of pending reviews
   */
  findAllPending: async () => {
    const result = await pool.query('SELECT * FROM reviews WHERE approved = FALSE');
    return result.rows;
  },

  /**
   * Inserts a new review into the database.
   * @async
   * @param {Review} review - The review data to insert
   * @returns {Promise<void>}
   */
  create: async (review) => {
    await pool.query(
      'INSERT INTO reviews (name, stars, topic, credit, site, comment) VALUES ($1, $2, $3, $4, $5, $6)',
      [review.name, review.stars, review.topic, review.credits, review.site, review.comment]
    );
  },

  /**
   * Deletes a review by its ID.
   * @async
   * @param {number} id - The ID of the review to delete
   * @returns {Promise<void>}
   * @throws {Error} If no review with the given ID is found
   */
  deleteById: async (id) => {
    const result = await pool.query('DELETE FROM reviews WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw new Error("review not found");
    }
  },

  /**
   * Retrieves all approved reviews filtered by topic.
   * @async
   * @param {string} topic - The topic to filter by
   * @returns {Promise<Review[]>} List of matching approved reviews
   */
  filter: async (topic) => {
    const result = await pool.query('SELECT * FROM reviews WHERE topic = $1 AND approved = TRUE', [topic]);
    return result.rows;
  },

  /**
   * Approves a review by its ID.
   * @async
   * @param {number} id - The ID of the review to approve
   * @returns {Promise<void>}
   * @throws {Error} If no review with the given ID is found
   */
  approve: async (id) => {
    const result = await pool.query('UPDATE reviews SET approved = TRUE WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw new Error("review not found");
    }
  }
}



/**
 * Initializes the database by creating the reviews table if it does not exist.
 * @async
 * @returns {Promise<void>}
 */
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
