
const fs = require("fs").promises;
const path = require("path");

const dbPath = path.join(__dirname, "../data/db.json");

// Read data from db.json
const readData = async () => {
  const data = await fs.readFile(dbPath, "utf-8");
  return JSON.parse(data);
};

// Write data into db.json
const writeData = async (data) => {
  await fs.writeFile(
    dbPath,
    JSON.stringify(data, null, 2)
  );
};

// GET all courses
const getCourses = async (req, res) => {
  try {
    const data = await readData();
    res.status(200).json(data.courses);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// GET single course
const getCourseById = async (req, res) => {
  try {
    const data = await readData();

    const course = data.courses.find(
      (course) => course.id === req.params.id
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch course" });
  }
};

// CREATE course
const createCourse = async (req, res) => {
  try {
    const data = await readData();

    const newCourse = {
      ...req.body,
      id: req.body.id || Date.now().toString(),
    };

    data.courses.push(newCourse);

    await writeData(data);

    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ message: "Failed to create course" });
  }
};

// UPDATE course
const updateCourse = async (req, res) => {
  try {
    const data = await readData();

    const index = data.courses.findIndex(
      (course) => course.id === req.params.id
    );

    if (index === -1) {
      return res.status(404).json({ message: "Course not found" });
    }

    const updatedCourse = {
      ...data.courses[index],
      ...req.body,
      id: data.courses[index].id,
    };

    data.courses[index] = updatedCourse;

    await writeData(data);

    res.status(200).json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: "Failed to update course" });
  }
};

// DELETE course
const deleteCourse = async (req, res) => {
  try {
    const data = await readData();

    const index = data.courses.findIndex(
      (course) => course.id === req.params.id
    );

    if (index === -1) {
      return res.status(404).json({ message: "Course not found" });
    }

    const deletedCourse = data.courses.splice(index, 1)[0];

    await writeData(data);

    res.status(200).json({
      message: "Course deleted successfully",
      course: deletedCourse,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete course" });
  }
};
// GET all concepts
const getConcepts = async (req, res) => {
  try {
    const data = await readData();

    res.status(200).json(data.concepts || []);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch concepts",
    });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  getConcepts,
};