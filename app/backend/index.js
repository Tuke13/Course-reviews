/**
 * @fileoverview Express application entry point.
 * Configures middleware, static file serving, and API routing.
 */

const path = require("path");
const express = require('express');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const router = require("./routing");
const app = express();
const port = process.env.PORT || 3000;

/**
 * Parses incoming request with JSON body into req.body.
 */
app.use(express.json());

/**
 * Serves the built Vite project as static files for the frontend.
 */
app.use(express.static(path.join(__dirname, "public")));

/**
 * Mounts the reviews router on the seth path.
 */
app.use("/api/reviews", router);

/**
 * Starts the HTTP server on the given port.
 * @listens {number} port. Default 3000 if env variable isn't set.
 */
app.listen(port, () => {
  console.log(`site up in http://localhost:${port}/`);
});
