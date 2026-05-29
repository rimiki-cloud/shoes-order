const mysql = require("mysql2");

// Single connection
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",
    database: "shoes_order"
});

connection.connect((err) => {
    if (err) {
        console.error("❌ DB connection failed:", err.message);
        return;
    }
    console.log("✅ MySQL Connected");
});

module.exports = connection;