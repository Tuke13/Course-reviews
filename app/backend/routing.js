const express = require("express");
const Joi = require('joi');
const db = require('./crudRepo');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await db.findAll();
    res.json(result);
  } catch (err) {
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
