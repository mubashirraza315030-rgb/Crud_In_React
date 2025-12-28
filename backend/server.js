const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "lms_project"
})

app.get('/', (req, res)=> {
    const sql = "SELECT * FROM users";
    db.query(sql, (err, data) => {
        if(err) return res.json(err);
        return res.json(data);
    })
})


app.post('/create', (req, res) => {
    // Standard SQL format is safer
    const sql = "INSERT INTO users (name, phone, email) VALUES (?, ?, ?)";
    const values = [
        req.body.name, 
        req.body.phone, 
        req.body.email
    ];

    db.query(sql, values, (err, data) => {
        if(err) {
            console.error("Database Error:", err); // This prints the error in your terminal
            return res.status(500).json(err);
        }
        return res.json(data);
    });
});


// Get a single user's data to fill the Update form
app.get('/getrecord/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if(err) return res.json(err);
        return res.json(data);
    })
})

// Update user in database
app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE users SET name = ?, phone = ?, email = ? WHERE id = ?";
    const values = [
        req.body.name,
        req.body.phone,
        req.body.email,
        id
    ];
    db.query(sql, values, (err, data) => {
        if(err) return res.json(err);
        return res.json(data);
    })
})


// Route to delete a user
app.delete('/delete/:id', (req, res) => {
    const sql = "DELETE FROM users WHERE id = ?";
    const id = req.params.id;

    db.query(sql, [id], (err, data) => {
        if(err) return res.json(err);
        return res.json(data);
    })
})


app.listen(8081, () => {
    console.log("Listening...");
})