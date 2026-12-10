
const express = require("express");
const cors = require("cors");

const courseRoutes = require("./routes/courseRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Course APIs
app.use("/api/courses", courseRoutes);

app.get("/", (req, res) => {
  res.send("Course Curriculum Builder Backend is Running!");
});
app.get("/api/concepts", require("./controllers/courseController").getConcepts);
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
