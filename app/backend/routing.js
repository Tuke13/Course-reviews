const express = require("express");
const Joi = require('joi');
const db = require('./crudRepo');
const router = express.Router();
const path = require("path");
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const reviewSchema = Joi.object({
  name: Joi.string().min(5).required(),
  stars: Joi.number().min(1).max(5).required(),
  topic: Joi.string().required(),
  credits: Joi.number().min(1).max(30).required(),
  site: Joi.string().min(4).required(),
  comment: Joi.string().allow('')
}).required();

router.get('/', async (req, res) => {
  try {
    const result = await db.findAll();
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

router.get('/pending', async (req, res) => {
  try {
    const result = await db.findAllPending();
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

router.get('/:topic', async (req, res) => {
  const { topic } = req.params;
  try {
    const result = await db.filter(topic);
    res.json(result);
  } catch (err) {
    res.status(500).send({ error: "Internal Server Error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const result = reviewSchema.validate(req.body);
    if (result.error) return res.status(400).json({ error: result.error.message });
    else {
      await db.create(result.value);
      res.status(201).json({ success: true });
    }
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.patch('/:myId', async (req, res) => {
  try {
    const id = Number(req.params.myId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    else {
      await db.approve(id);
      res.status(204).json({ success: true });
    }
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

router.delete("/:myId", async (req, res) => {
  try {
    const id = Number(req.params.myId);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    else {
      await db.deleteById(id);
      res.status(204).json({ success: true });
    }
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
});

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
