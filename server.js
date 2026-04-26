const express = require("express");
const sql = require("mssql");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ตั้งค่า SQL Server
const config = {
    user: 'root',
    password: 'password',
    server: 'DESKTOP-2BI2EKN',
    database: 'Student',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

// เชื่อม DB
sql.connect(config).then(() => {
    console.log("Connected to SQL Server");
});

// CREATE
app.post("/users", async (req, res) => {
    const { name, email } = req.body;
    await sql.query`INSERT INTO UserName (name, email) VALUES (${name}, ${email})`;
    res.send("User added");
});

// READ
app.get("/users", async (req, res) => {
    const result = await sql.query`SELECT * FROM UserName`;
    res.json(result.recordset);
});

// UPDATE
app.put("/users/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    await sql.query`
        UPDATE UserName 
        SET name=${name}, email=${email}
        WHERE id=${id}
    `;
    res.send("Updated");
});

// DELETE
app.delete("/users/:id", async (req, res) => {
    const { id } = req.params;
    await sql.query`DELETE FROM UserName WHERE id=${id}`;
    res.send("Deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));
