const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "9652",
    database: "job_tracker",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// // Explicit connection test
// pool.getConnection((err, connection) => {
//     if (err) {
//         console.error("❌ MySQL connection failed:", err.message);
//         return;
//     }
//     console.log("✅ MySQL connected successfully");
//     connection.release();
// });

module.exports = pool.promise();
