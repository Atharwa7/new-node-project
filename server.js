const express = require('express');
const app = express();
const port = 8000;

app.use(express.json());

let students = [
    { id: 1, name: "Amey", age: 25, qualification: "B.Tech", branch: "IT", city: "Pune" },
    { id: 2, name: "Rahul", age: 23, qualification: "M.Tech", branch: "CSE", city: "Mumbai" },
    { id: 3, name: "Sneha", age: 22, qualification: "B.Sc", branch: "Physics", city: "Delhi" }
];
// Create a new student
app.post('/students', (req, res) => {
    const { age, name, qualification, branch, city } = req.body;

    if (!age || !name || !qualification || !branch || !city) {
        return res.status(400).json({ message: "Provide all the required fields" });
    }
    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age: parseInt(age),
        qualification,
        branch,
        city
    };
    students.push(newStudent);
    res.status(201).json({ message: "Student Added Successfully", student: newStudent });
});

// get all students
app.get('/students', (req, res) => {
    res.json(students);
});

//Get student by id
app.get('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
});

// update student by id
app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }
    const { name, age, qualification, branch, city } = req.body;
    if (name) student.name = name;
    if (age) student.age = parseInt(age);
    if (qualification) student.qualification = qualification;
    if (branch) student.branch = branch;
    if (city) student.city = city;
    res.json({ message: " Student Updated successfully", student });
});

//delete student by id
app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentExists = students.some(s => s.id === studentId);
    if (!studentExists) {
        return res.status(404).json({ message: "Student not found" });
    }
    students = students.filter(s => s.id !== studentId);
    res.json({ message: "Student deleted successfully" });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});