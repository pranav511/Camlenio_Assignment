const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const logger = require("./utils/logger");

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());

// console logs in dev
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// file logs
app.use(logger);

// Health check
app.get("/", (req, res) => {
  res.send("Assignment Workflow API is running successfully!");
});

module.exports = app;
