/**
 * @fileoverview Reviews API router.
 * Handles HTTP request and uses crudRepo.js to handle them.
 * @module routing
 */

const express = require("express");
const Joi = require('joi');
const db = require('./crudRepo');
const router = express.Router();
const path = require("path");
require('dotenv').config({ path: path.join(__dirname, '../.env') });

/**
 * Joi validation for a review object.
 */
const reviewSchema = Joi.object({
  name: Joi.string().min(5).required(),
  stars: Joi.number().min(1).max(5).required(),
  topic: Joi.string().required(),
  credits: Joi.number().min(1).max(30).required(),
  site: Joi.string().min(4).required(),
  comment: Joi.string().allow('')
}).required();

/**
 * GET /api/reviews
 * Returns all approved reviews.
 * @returns {Array<Object>} 200 - list of reviews
 * @returns {Object} 500 - Error message
 */
router.get('/', async (req, res) => {
  try {
    const result = await db.findAll();
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

/**
 * GET /api/reviews/pending
 * Returns all reviews that are in pending state.
 * @returns {Array<Object>} 200 - list of pending reviews
 * @returns {Object} 500 - Error message
 */
router.get('/pending', async (req, res) => {
  try {
    const result = await db.findAllPending();
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

/**
 * GET /api/reviews/:topic
 * Returns all reviews filtered by topic.
 * @name GET /:topic
 * @param {string} req.params.topic - The topic to filter reviews by
 * @returns {Array<Object>} 200 - Filtered list of reviews
 * @returns {Object} 500 - Error message
 */
router.get('/:topic', async (req, res) => {
  const { topic } = req.params;
  try {
    const result = await db.filter(topic);
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

/**
 * POST /api/reviews
 * Creates a new review after validating the request body.
 * @param {Object} req.body - The review payload
 * @param {string} req.body.name - Course name
 * @param {number} req.body.stars - Rating for course
 * @param {string} req.body.topic - Course topic
 * @param {number} req.body.credits - Credits
 * @param {string} req.body.site - Where course can be found
 * @param {string} [req.body.comment] - Optional comment
 * @returns {Object} 201 - { success: true }
 * @returns {Object} 400 - Validation error
 * @returns {Object} 500 - Internal Server Error
 */
router.post("/", async (req, res) => {
  try {
    const result = reviewSchema.validate(req.body);
    if (result.error) {
      return res.status(400).json({ error: "Review didn't pass validation" });
    } else {
      await db.create(result.value);
      res.status(201).json({ success: true });
    }
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

/**
 * PATCH /api/reviews/:myId
 * Approves a review by its numeric ID.
 * @param {string} req.params.myId - The numeric ID of the review to approve
 * @returns {void} 204 - Review successfully approved 
 * @returns {Object} 400 - Invalid ID
 * @returns {Object} 404 - Review not found
 */
router.patch('/:myId', async (req, res) => {
  try {
    const id = Number(req.params.myId);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    } else {
      await db.approve(id);
      res.status(204).send();
    }
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

/**
 * DELETE /api/reviews/:myId
 * Deletes a review by its numeric ID.
 * @param {string} req.params.myId - The numeric ID of the review to delete
 * @returns {void} 204 - Review successfully deleted
 * @returns {Object} 400 - Invalid ID
 * @returns {Object} 404 - Review not found
 */
router.delete("/:myId", async (req, res) => {
  try {
    const id = Number(req.params.myId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    else {
      await db.deleteById(id);
      res.status(204).send();
    }
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

/**
 * POST /api/reviews/login
 * Authenticates an admin user using credentials from environment variables.
 * @param {Object} req.body - Login credentials
 * @param {string} req.body.username - Given username
 * @param {string} req.body.password - Given password
 * @returns {Object} 200 - { success: true }
 * @returns {Object} 401 - Unauthorized
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.ADMIN_USERNAME
    && password === process.env.ADMIN_PASSWORD) {
      res.json({ success: true });
  } else {
    res.status(401).json({ succes: false});
  }
});

module.exports = router;
