
const express = require("express");

const router = express.Router();
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getConcepts,
} = require("../controllers/courseController");
// GET all courses
router.get("/", getCourses);

// GET course by ID
router.get("/:id", getCourseById);

// CREATE course
router.post("/", createCourse);

// UPDATE course
router.put("/:id", updateCourse);

// DELETE course
router.delete("/:id", deleteCourse);
router.get("/concepts", getConcepts);

module.exports = router;
