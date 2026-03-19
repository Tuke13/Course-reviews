const express = require("express");
const Joi = require('joi');
const db = require('./crudRepo');
const router = express.Router();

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

module.exports = router;
