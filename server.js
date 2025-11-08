const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const app = express();
const port = 3000;

// Middleware
app.use(express.static(path.join(__dirname, "public"))); // your HTML/JS/CSS files
app.use(bodyParser.json()); // parse JSON

// POST route for consultation form
app.post("/submit-consultation", (req, res) => {
  const { name, email, phone, specialty, message } = req.body;

  if (!name || !email || !phone || !specialty || !message) {
    return res.status(400).send("All fields are required");
  }

  console.log("New Consultation Request:", req.body);

  // TODO: Save to database if needed
  // e.g., MongoDB: db.collection("consultations").insertOne(req.body);

  res.status(200).send("Consultation submitted successfully");
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
