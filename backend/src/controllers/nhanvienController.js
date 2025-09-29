const oracledb = require("oracledb");

// ✅ Hàm chuyển đổi an toàn
function toNumberSafe(value) {
  if (value === null || value === "" || typeof value === "undefined") return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

// ====== Lấy toàn bộ nhân viên ======
async function getNV(req, res) {
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      "SELECT * FROM NHAN_VIEN",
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

// ====== Lấy 1 nhân viên theo ID ======
async function getNVById(req, res) {
  const { id } = req.params;
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      "SELECT * FROM NHAN_VIEN WHERE MA_NHAN_VIEN = :id",
      [id],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Không tìm thấy nhân viên" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ====== Thêm nhân viên ======
async function addNV(req, res) {
  const {
    HO_TEN, NGAY_SINH, GIOI_TINH,
    EMAIL, SDT, MA_LOAI_NHAN_VIEN,
    CCCD, MATAIKHOAN
  } = req.body;

  const hoTen = HO_TEN;
  const ngaySinh = NGAY_SINH ? `${NGAY_SINH} 00:00:00` : null;
  const gioiTinh = toNumberSafe(GIOI_TINH);
  const email = EMAIL;
  const sdt = SDT;
  const maLoaiNV = toNumberSafe(MA_LOAI_NHAN_VIEN);
  const cccd = CCCD;
  const maTaiKhoan = MATAIKHOAN === "" ? null : MATAIKHOAN;

  let connection;
  try {
    connection = await oracledb.getConnection();
    await connection.execute(
      `INSERT INTO NHAN_VIEN (
        MA_NHAN_VIEN, HO_TEN, NGAY_SINH, GIOI_TINH,
        EMAIL, SDT, MA_LOAI_NHAN_VIEN, CCCD, MATAIKHOAN
      ) VALUES (
        NV.NEXTVAL, :HO_TEN,
        TO_DATE(:NGAY_SINH, 'YYYY-MM-DD HH24:MI:SS'),
        :GIOI_TINH, :EMAIL, :SDT,
        :MA_LOAI_NHAN_VIEN, :CCCD, :MATAIKHOAN
      )`,
      {
        HO_TEN: hoTen,
        NGAY_SINH: ngaySinh,
        GIOI_TINH: gioiTinh,
        EMAIL: email,
        SDT: sdt,
        MA_LOAI_NHAN_VIEN: maLoaiNV,
        CCCD: cccd,
        MATAIKHOAN: maTaiKhoan
      },
      { autoCommit: true }
    );

    res.status(201).json({ message: "✅ Thêm nhân viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi khi thêm nhân viên:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ====== Cập nhật nhân viên ======
async function updateNV(req, res) {
  const { id } = req.params;
  const {
    HO_TEN, NGAY_SINH, GIOI_TINH,
    EMAIL, SDT, MA_LOAI_NHAN_VIEN,
    CCCD, MATAIKHOAN
  } = req.body;

  const hoTen = HO_TEN;
  const ngaySinh = NGAY_SINH ? `${NGAY_SINH} 00:00:00` : null;
  const gioiTinh = GIOI_TINH !== "" ? Number(GIOI_TINH) : null;
  const email = EMAIL;
  const sdt = SDT;
  const maLoaiNV = MA_LOAI_NHAN_VIEN !== "" ? Number(MA_LOAI_NHAN_VIEN) : null;
  const cccd = CCCD;
  const maTaiKhoan = MATAIKHOAN === "" ? null : MATAIKHOAN;

  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      `UPDATE NHAN_VIEN SET
        HO_TEN = :HO_TEN,
        NGAY_SINH = TO_DATE(:NGAY_SINH, 'YYYY-MM-DD HH24:MI:SS'),
        GIOI_TINH = :GIOI_TINH,
        EMAIL = :EMAIL,
        SDT = :SDT,
        MA_LOAI_NHAN_VIEN = :MA_LOAI_NHAN_VIEN,
        CCCD = :CCCD,
        MATAIKHOAN = :MATAIKHOAN
      WHERE MA_NHAN_VIEN = :id`,
      {
        HO_TEN: hoTen,
        NGAY_SINH: ngaySinh,
        GIOI_TINH: gioiTinh,
        EMAIL: email,
        SDT: sdt,
        MA_LOAI_NHAN_VIEN: maLoaiNV,
        CCCD: cccd,
        MATAIKHOAN: maTaiKhoan,
        id
      },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: "Không tìm thấy nhân viên để cập nhật" });
    }

    res.json({ message: "✅ Cập nhật nhân viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi cập nhật nhân viên:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

// ====== Xóa nhân viên ======
async function deleteNV(req, res) {
  const { id } = req.params;
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      "DELETE FROM NHAN_VIEN WHERE MA_NHAN_VIEN = :id",
      [id],
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: "Không tìm thấy nhân viên" });
    }

    res.json({ message: "Xóa nhân viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi khi xóa nhân viên:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

module.exports = { getNV, getNVById, addNV, updateNV, deleteNV };
