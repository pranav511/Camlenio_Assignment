const dotenv = require("dotenv");
const connectDB = require("./config/db");
const app = require("./app");   // ✅ import app.js instead of creating new express()

dotenv.config();
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/assignments", require("./routes/assignmentRoutes"));
app.use("/api/submissions", require("./routes/submissionRoutes"));

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
