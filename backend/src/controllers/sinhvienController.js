const oracledb = require("oracledb");

// ✅ Hàm chuyển đổi an toàn
function toNumberSafe(value) {
  if (value === null || value === "" || typeof value === "undefined") return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}


async function getSV(req, res) {
  let connection;
  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute("SELECT * FROM SINH_VIEN", [], {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
    });
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

async function getSVById(req, res) {
  const { id } = req.params;
  let connection;

  try {
    connection = await oracledb.getConnection();
    const result = await connection.execute(
      `SELECT * FROM SINH_VIEN WHERE MA_SINH_VIEN = :id`,
      [id],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Không tìm thấy sinh viên" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}

async function addSV(req, res) {
  const {
    MA_LOP, HO_TEN, NGAY_SINH, GIOI_TINH, CCCD,
    NGAY_VAO_TRUONG, MA_HINH_THUC_DAO_TAO, TRANG_THAI,
    MATAIKHOAN, MA_LOAI_SINH_VIEN, TIEN_TAI_KHOAN
  } = req.body;

  console.log("📥 Dữ liệu frontend gửi lên:", req.body);

  const malop = toNumberSafe(MA_LOP);
  const hoTen = HO_TEN;
  const ngaySinh = NGAY_SINH ? `${NGAY_SINH} 00:00:00` : null;
  const gioiTinh = toNumberSafe(GIOI_TINH);
  const cccd = CCCD;
  const ngayVaoTruong = NGAY_VAO_TRUONG ? `${NGAY_VAO_TRUONG} 00:00:00` : null;
  const mahtdt = toNumberSafe(MA_HINH_THUC_DAO_TAO);
  const trangThai = toNumberSafe(TRANG_THAI);
  const maTaiKhoan = MATAIKHOAN === "" ? null : MATAIKHOAN;
  const maLoaiSV = toNumberSafe(MA_LOAI_SINH_VIEN);
  const tienTaiKhoan = toNumberSafe(TIEN_TAI_KHOAN);

  let connection;

  try {
    connection = await oracledb.getConnection();

    await connection.execute(
      `INSERT INTO SINH_VIEN (
        MA_SINH_VIEN, MA_LOP, HO_TEN, NGAY_SINH, GIOI_TINH, CCCD,
        NGAY_VAO_TRUONG, MA_HINH_THUC_DAO_TAO, TRANG_THAI,
        MATAIKHOAN, MA_LOAI_SINH_VIEN, TIEN_TAI_KHOAN
      ) VALUES (
        SV.NEXTVAL, :MA_LOP, :HO_TEN, 
        TO_DATE(:NGAY_SINH, 'YYYY-MM-DD HH24:MI:SS'), 
        :GIOI_TINH, :CCCD,
        TO_DATE(:NGAY_VAO_TRUONG, 'YYYY-MM-DD HH24:MI:SS'), 
        :MA_HINH_THUC_DAO_TAO, :TRANG_THAI,
        :MATAIKHOAN, :MA_LOAI_SINH_VIEN, :TIEN_TAI_KHOAN
      )`,
      {
        MA_LOP: malop,
        HO_TEN: hoTen,
        NGAY_SINH: ngaySinh,
        GIOI_TINH: gioiTinh,
        CCCD: cccd,
        NGAY_VAO_TRUONG: ngayVaoTruong,
        MA_HINH_THUC_DAO_TAO: mahtdt,
        TRANG_THAI: trangThai,
        MATAIKHOAN: maTaiKhoan,
        MA_LOAI_SINH_VIEN: maLoaiSV,
        TIEN_TAI_KHOAN: tienTaiKhoan
      },
      { autoCommit: true }
    );

    res.status(201).json({ message: "✅ Thêm sinh viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi khi thêm sinh viên:", err.message);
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

async function updateSV(req, res) {
  const {
    HO_TEN, NGAY_SINH, GIOI_TINH, CCCD,
    MA_LOP, NGAY_VAO_TRUONG, MA_HINH_THUC_DAO_TAO,
    TRANG_THAI, MATAIKHOAN, MA_LOAI_SINH_VIEN, TIEN_TAI_KHOAN
  } = req.body;
  const id = req.params.id;

  const hoTen = HO_TEN;
  const ngaySinh = NGAY_SINH ? `${NGAY_SINH} 00:00:00` : null;
  const gioiTinh = GIOI_TINH !== "" ? Number(GIOI_TINH) : null;
  const cccd = CCCD;
  const maLop = MA_LOP !== "" ? Number(MA_LOP) : null;
  const ngayVaoTruong = NGAY_VAO_TRUONG ? `${NGAY_VAO_TRUONG} 00:00:00` : null;
  const mahtdt = MA_HINH_THUC_DAO_TAO !== "" ? Number(MA_HINH_THUC_DAO_TAO) : null;
  const trangThai = TRANG_THAI !== "" ? Number(TRANG_THAI) : null;
  const maTaiKhoan = MATAIKHOAN === "" ? null : MATAIKHOAN;
  const maLoaiSV = MA_LOAI_SINH_VIEN !== "" ? Number(MA_LOAI_SINH_VIEN) : null;
  const tienTK = TIEN_TAI_KHOAN !== "" ? Number(TIEN_TAI_KHOAN) : null;

  console.log("📩 Cập nhật:", {
    hoTen, ngaySinh, gioiTinh, cccd, maLop, ngayVaoTruong,
    mahtdt, trangThai, maTaiKhoan, maLoaiSV, tienTK
  });

  let connection;
  try {
    connection = await oracledb.getConnection();

    const result = await connection.execute(
      `UPDATE SINH_VIEN SET
        HO_TEN = :HO_TEN,
        NGAY_SINH = TO_DATE(:NGAY_SINH, 'YYYY-MM-DD HH24:MI:SS'),
        GIOI_TINH = :GIOI_TINH,
        CCCD = :CCCD,
        MA_LOP = :MA_LOP,
        NGAY_VAO_TRUONG = TO_DATE(:NGAY_VAO_TRUONG, 'YYYY-MM-DD HH24:MI:SS'),
        MA_HINH_THUC_DAO_TAO = :MA_HINH_THUC_DAO_TAO,
        TRANG_THAI = :TRANG_THAI,
        MATAIKHOAN = :MATAIKHOAN,
        MA_LOAI_SINH_VIEN = :MA_LOAI_SINH_VIEN,
        TIEN_TAI_KHOAN = :TIEN_TAI_KHOAN
      WHERE MA_SINH_VIEN = :id`,
      {
        HO_TEN: hoTen,
        NGAY_SINH: ngaySinh,
        GIOI_TINH: gioiTinh,
        CCCD: cccd,
        MA_LOP: maLop,
        NGAY_VAO_TRUONG: ngayVaoTruong,
        MA_HINH_THUC_DAO_TAO: mahtdt,
        TRANG_THAI: trangThai,
        MATAIKHOAN: maTaiKhoan,
        MA_LOAI_SINH_VIEN: maLoaiSV,
        TIEN_TAI_KHOAN: tienTK,
        id
      },
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: "Không tìm thấy sinh viên để cập nhật" });
    }

    res.json({ message: "✅ Cập nhật sinh viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi khi cập nhật sinh viên:", err.message);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}



async function deleteSV(req, res) {
  let connection;
  try {
    const { id } = req.params;
    console.log("🧾 Đang xóa sinh viên với MA_SINH_VIEN =", id);

    connection = await oracledb.getConnection();

    const result = await connection.execute(
      "DELETE FROM SINH_VIEN WHERE MA_SINH_VIEN = :id",
      [id],
      { autoCommit: true }
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ error: "Không tìm thấy sinh viên" });
    }

    res.json({ message: "Xóa sinh viên thành công!" });
  } catch (err) {
    console.error("❌ Lỗi khi xóa sinh viên:", err);
    res.status(500).json({ error: err.message });
  } finally {
    if (connection) await connection.close();
  }
}


module.exports = { getSV, getSVById, addSV, updateSV, deleteSV };
