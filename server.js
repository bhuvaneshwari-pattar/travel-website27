const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, ".."))); // Serves static files

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "travel_agency1"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Failed to connect to MySQL:", err);
  } else {
    console.log("✅ Connected to MySQL");
  }
});

// ✅ Root Route (optional)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});
app.use(express.static(path.join(__dirname, "../frontend")));


// ✅ Registration Route
app.post("/register", (req, res) => {
  const { fullName, email, username, password } = req.body;

  const sql = "INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)";
  db.query(sql, [fullName, email, username, password], (err, result) => {
    if (err) {
      console.error("❌ Registration error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(200).json({ message: "✅ Registered successfully!" });
  });
});

// ✅ Login Route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.error("❌ Login error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length > 0) {
      res.status(200).json({ message: "✅ Login successful" });
    } else {
      res.status(401).json({ message: "❌ Invalid username or password" });
    }
  });
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
