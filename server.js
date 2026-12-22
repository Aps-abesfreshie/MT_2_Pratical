const express = require('express');

const app = express();

app.use(express.json());


let employees = [
    { id: 1, name: "Abhay", salary: 30000, department: "IT" },
    { id: 2, name: "Aman", salary: 25000, department: "HR" },
    { id: 3, name: "Rahul", salary: 35000, department: "Finance" }
];

// GET 
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST 
app.post('/employees', (req, res) => {
    const employee = req.body;
    employees.push(employee);

    res.status(201).json({
        message: "Employee added successfully",
        employee
    });
});

//put
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employee.name = req.body.name;
    employee.salary = req.body.salary;
    employee.department = req.body.department;

    res.json({
        message: "Employee updated successfully",
        employee
    });
});

// DELETE - Remove employee using ID
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees.splice(index, 1);

    res.json({
        message: "Employee deleted successfully"
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});