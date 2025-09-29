require("dotenv").config();   // tải biến môi trường từ .env
const oracledb = require("oracledb");

async function connectDB() {
  try {
    await oracledb.createPool({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectString: process.env.DB_CONNECTION_STRING,
      poolMin: 2,
      poolMax: 10,
      poolIncrement: 2,
    });
    console.log("✅ Kết nối OracleDB thành công!");
  } catch (err) {
    console.error("❌ Lỗi kết nối OracleDB:", err.message);
    process.exit(1);
  }
}

module.exports = { connectDB, oracledb };
