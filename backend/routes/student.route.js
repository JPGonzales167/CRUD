const express = require("express");
const studentRoute = express.Router();

// model
let StudentModel = require("../models/Student");

// CREATE student
studentRoute.post("/create-student", async (req, res, next) => {
  try {
    const data = await StudentModel.create(req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// READ all students
studentRoute.get("/", async (req, res, next) => {
  try {
    const data = await StudentModel.find();
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// READ single student by ID
studentRoute.get("/edit-student/:id", async (req, res, next) => {
  try {
    const data = await StudentModel.findById(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// UPDATE student
studentRoute.put("/update-student/:id", async (req, res, next) => {
  try {
    const data = await StudentModel.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true } // return the updated document
    );
    res.json(data);
    console.log("Student successfully updated!");
  } catch (error) {
    next(error);
  }
});

// DELETE student
studentRoute.delete("/delete-student/:id", async (req, res, next) => {
  try {
    const data = await StudentModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ msg: "Student deleted successfully", data });
  } catch (error) {
    next(error);
  }
});

module.exports = studentRoute;
