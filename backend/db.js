import mysql from "mysql2";
import dotenv from "dotenv";
dotenv.config();

const db = mysql.createConnection({
  host: process.env.localhost,
  user: process.env.root,       
  password: "",        
  database: process.env.student_feedback,          
});


db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

export default db;
