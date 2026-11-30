const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const Student = require('./models/students');

const app = express();

app.use(bodyParser.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/booksdb')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));


// GET - Retrieve all students
app.get('/api/stud', async (req, res) => {
    try {
        const studs = await Student.find();
        res.json(studs);
    } catch (err) {
        res.status(500).json({
            message: 'Error retrieving students'
        });
    }
});


// GET - Retrieve a single student by ID
app.get('/api/stud/:id', async (req, res) => {
    try {
        const studs = await Student.findById(req.params.id);

        if (studs) {
            res.json(studs);
        } else {
            res.status(404).json({
                message: 'Student not found'
            });
        }
    } catch (err) {
        res.status(500).json({
            message: 'Error retrieving student'
        });
    }
});


// POST - Add a new student
app.post('/api/stud', async (req, res) => {
    try {
        const newStuds = new Student(req.body);
        const savedStuds = await newStuds.save();

        res.json({
            message: 'Student added successfully!',
            Students: savedStuds
        });
    } catch (err) {
        res.status(500).json({
            message: 'Error adding student'
        });
    }
});


// PUT - Update a student by ID
app.put('/api/stud/:id', async (req, res) => {
    try {
        const updatedStuds = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (updatedStuds) {
            res.json({
                message: 'Student updated successfully!',
                Students: updatedStuds
            });
        } else {
            res.status(404).json({
                message: 'Student not found'
            });
        }
    } catch (err) {
        res.status(500).json({
            message: 'Error updating student'
        });
    }
});


// DELETE - Delete a student by ID
app.delete('/api/stud/:id', async (req, res) => {
    try {
        const deletedStuds = await Student.findByIdAndDelete(
            req.params.id
        );

        if (deletedStuds) {
            res.json({
                message: 'Student deleted successfully!'
            });
        } else {
            res.status(404).json({
                message: 'Student not found'
            });
        }
    } catch (err) {
        res.status(500).json({
            message: 'Error deleting student'
        });
    }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log('Server running on port ' + PORT);
});