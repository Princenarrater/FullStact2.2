const mongoose = require('mongoose');

// Define the schema for a Student
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student's name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Student's age is required"],
    },
    course: {
      type: String,
      required: [true, "Student's course is required"],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// Create and export the Student model
const Student = mongoose.model('Student', studentSchema);
module.exports = Student;