// Synthetic scanner fixture ONLY; never execute or deploy.
const express = require('express');
const mysql = require('mysql2');
const app = express();
const db = mysql.createConnection({});
app.get('/users', (req, res) => {
  const name = req.query.name;
  db.query("SELECT * FROM users WHERE name = '" + name + "'", (err, rows) => res.json(rows));
});
app.get('/evaluate', (req, res) => {
  const value = eval(req.query.expression);
  res.send(String(value));
});
