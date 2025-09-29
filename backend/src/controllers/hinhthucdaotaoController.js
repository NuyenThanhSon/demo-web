const oracledb = require("oracledb");

// Hàm chuyển đổi an toàn sang NUMBER (trả về null nếu rỗng hoặc không hợp lệ)
function toNumberSafe(value) {
  if (value === null || value === "" || typeof value === "undefined") return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

// ===================== LẤY TẤT CẢ =====================
async function getHTDD(req, res) {
  let connection;
  try {
    connection = await oracledb.getConnection(); // nhớ cấu hình sẵn trong app.js hoặc pool
    const result = await connection.execute(
      `SELECT * FROM HINH_THUC_DAO_TAO`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ===================== LẤY THEO ID =====================
async function getHTDTByID(req, res) {
  const { id } = req.params;
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      `SELECT * FROM HINH_THUC_DAO_TAO WHERE MA_HINH_THUC_DAO_TAO = :id`,
      { id: toNumberSafe(id) },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Không tìm thấy hình thức đào tạo" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ===================== THÊM MỚI =====================
async function addHTDT(req, res) {
  const { TEN_HINH_THUC_DAO_TAO, MO_TA } = req.body;

  // Validate dữ liệu đầu vào
  if (!TEN_HINH_THUC_DAO_TAO) {
    return res.status(400).json({ error: "Tên hình thức đào tạo là bắt buộc" });
  }

  let connection;
  try {
    connection = await oracledb.getConnection();
    await connection.execute(
      `INSERT INTO HINH_THUC_DAO_TAO 
         (MA_HINH_THUC_DAO_TAO, TEN_HINH_THUC_DAO_TAO, MO_TA)
       VALUES (HINHTHUCDAOTAO.NEXTVAL, :ten, :mota)`,
      {
        ten: TEN_HINH_THUC_DAO_TAO,
        mota: MO_TA || null
      },
      { autoCommit: true }
    );

    res.json({ message: "✅ Đã thêm hình thức đào tạo" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ===================== CẬP NHẬT =====================
async function updateHTDT(req, res) {
  const { id } = req.params;
  const { TEN_HINH_THUC_DAO_TAO, MO_TA } = req.body;

  if (!TEN_HINH_THUC_DAO_TAO) {
    return res.status(400).json({ error: "Tên hình thức đào tạo là bắt buộc" });
  }

  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      `UPDATE HINH_THUC_DAO_TAO
         SET TEN_HINH_THUC_DAO_TAO = :ten,
             MO_TA = :mota
       WHERE MA_HINH_THUC_DAO_TAO = :id`,
      {
        id: toNumberSafe(id),
        ten: TEN_HINH_THUC_DAO_TAO,
        mota: MO_TA || null
      },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: "Không tìm thấy để cập nhật" });
    }

    res.json({ message: "✅ Đã cập nhật hình thức đào tạo" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ===================== XÓA =====================
async function deleteHTDT(req, res) {
  const { id } = req.params;
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      `DELETE FROM HINH_THUC_DAO_TAO WHERE MA_HINH_THUC_DAO_TAO = :id`,
      { id: toNumberSafe(id) },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: "Không tìm thấy để xóa" });
    }

    res.json({ message: "✅ Đã xóa hình thức đào tạo" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// Export các hàm
module.exports = {
  getHTDD,
  getHTDTByID,
  addHTDT,
  updateHTDT,
  deleteHTDT
};
