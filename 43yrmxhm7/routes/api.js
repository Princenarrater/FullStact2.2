const express = require('express');
const router = express.Router();
const studentController = require('../controllers/student.controller.js');

// Route to create a new student
router.post('/', studentController.createStudent);

// Route to get all students
router.get('/', studentController.getAllStudents);

// Route to get a single student by their ID
router.get('/:id', studentController.getStudentById);

// Route to update a student by their ID
router.put('/:id', studentController.updateStudent);

// Route to delete a student by their ID
router.delete('/:id', studentController.deleteStudent);

module.exports = router;