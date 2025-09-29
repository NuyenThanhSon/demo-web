const oracledb = require("oracledb");

function toNumberSafe(value) {
  if (value === null || value === "" || typeof value === "undefined") return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

async function getUsers(req, res) 
{
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute("SELECT * FROM TAI_KHOAN", [], {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();}   
  }
    async function addUsers(req, res) {
    const {
      MATAIKHOAN, MATKHAU, LOAITAIKHOAN, TRANGTHAI
    } = req.body;
  
    console.log("📥 Dữ liệu frontend gửi lên:", req.body);
  
    const loaitaikhoan = toNumberSafe(LOAITAIKHOAN);
    const trangthaitk = toNumberSafe(TRANGTHAI);
    const username = MATAIKHOAN;
    const password = MATKHAU;
    let connection;
  
    try {
      connection = await oracledb.getConnection();
  
      await connection.execute(
        `INSERT INTO TAI_KHOAN (
          MATAIKHOAN, MATKHAU, LOAITAIKHOAN, TRANGTHAI
        ) VALUES (
          :MATAIKHOAN, :MATKHAU, :LOAITAIKHOAN, :TRANGTHAI
        )`,
        {
          MATAIKHOAN: username,
          MATKHAU: password,
          LOAITAIKHOAN: loaitaikhoan,
          TRANGTHAI: trangthaitk
        },
        { autoCommit: true }
      );
  
      res.status(201).json({ message: "✅ Thêm tài khoản thành công!" });
    } catch (err) {
      console.error("❌ Lỗi khi thêm tài khoản:", err.message);
      res.status(500).json({ error: err.message });
    } finally {
      if (connection) {
        try {
          await connection.close();
        } catch (closeErr) {
          console.error("❗ Lỗi khi đóng kết nối:", closeErr.message);
        }
      }
    }
  }
  async function deleteUsers(req, res) {
    let connection;
    try {
      const { username } = req.params;
      console.log("🧾 Đang xóa tài khoản với User Name: ", username);
  
      connection = await oracledb.getConnection();
  
      const result = await connection.execute(
        "DELETE FROM TAI_KHOAN WHERE MATAIKHOAN = :username",
        [username],
        { autoCommit: true }
      );
  
      if (result.rowsAffected === 0) {
        return res.status(404).json({ error: "Không tìm thấy tài khoản" });
      }
  
      res.json({ message: "Xóa tài khoản thành công!" });
    } catch (err) {
      console.error("❌ Lỗi khi xóa tài khoản:", err);
      res.status(500).json({ error: err.message });
    } finally {
      if (connection) await connection.close();
    }
  }
async function updateTRANGTHAI(req, res) {
  const { username } = req.params;
  let connection;

  try {
    connection = await oracledb.getConnection();

    const result = await connection.execute(
      "SELECT TRANGTHAI FROM TAI_KHOAN WHERE MATAIKHOAN = :username",
      [username],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Tài khoản không tồn tại" });
    }

    let currentTRANGTHAI = result.rows[0].TRANGTHAI;

    if (currentTRANGTHAI === null) {
      return res.status(400).json({ error: "Loại tài khoản không hợp lệ (NULL)" });
    }

    const newTRANGTHAI = currentTRANGTHAI < 1 ? currentTRANGTHAI + 1 : currentTRANGTHAI - 1;

    await connection.execute(
      "UPDATE TAI_KHOAN SET TRANGTHAI = :newTRANGTHAI WHERE MATAIKHOAN = :username",
      { newTRANGTHAI, username },
      { autoCommit: true }
    );

    res.json({ message: "Cập nhật trạng thái tài khoản thành công!", newTRANGTHAI });
  } catch (err) {
    console.error("❌ Lỗi khi cập nhật trạng thái tài khoản:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getUsers, addUsers, deleteUsers, updateTRANGTHAI };
