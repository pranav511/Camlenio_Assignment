const fs = require("fs");
const path = require("path");
const morgan = require("morgan");

// log folder create if not exist
const logDirectory = path.join(__dirname, "../logs");
if (!fs.existsSync(logDirectory)) {
  fs.mkdirSync(logDirectory);
}

// create write stream for access logs
const accessLogStream = fs.createWriteStream(
  path.join(logDirectory, "access.log"),
  { flags: "a" } // append mode
);

// morgan middleware
const logger = morgan("combined", { stream: accessLogStream });

module.exports = logger;
