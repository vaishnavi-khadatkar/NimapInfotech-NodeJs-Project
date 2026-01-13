const mysql = require("mysql2");

const database = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Vaishnavi@11102002",
  database: "shop",
  port: 3307
});

database.connect(err => {
  if (err) throw err;
  console.log("Database Connected Successfully");
});

module.exports = database;
