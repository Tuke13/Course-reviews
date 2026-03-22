const path = require("path");
const express = require('express');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const router = require("./routing");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.use("/api/reviews", router);

app.listen(port, () => {
  console.log(`site up in http://localhost:${port}/`);
});
