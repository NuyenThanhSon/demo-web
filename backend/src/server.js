require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");
const sinhvienRoutes = require("./routes/sinhvienRoutes");
const taikhoanRoutes = require("./routes/taikhoanRoutes");
const hinhthucdaotaoRoutes = require("./routes/hinhthucdaotaoRoutes");
const nhanvienRoutes = require("./routes/nhanvienRoutes");


const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/sinhvien", sinhvienRoutes);
app.use("/api/taikhoan", taikhoanRoutes);
app.use("/api/hinhthucdaotao", hinhthucdaotaoRoutes);
app.use("/api/nhanvien", nhanvienRoutes);


// Kết nối DB trước, rồi mới mở cổng
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () =>
      console.log(`✅ Server chạy tại http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("❌ Không thể kết nối OracleDB:", err.message);
    process.exit(1);
  }
})();
