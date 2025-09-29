import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentManager() {
  const [students, setStudents] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    MA_SINH_VIEN: "",
    MA_LOP: "",
    HO_TEN: "",
    NGAY_SINH: "",
    GIOI_TINH: "",
    CCCD: "",
    NGAY_VAO_TRUONG: "",
    MA_HINH_THUC_DAO_TAO: "",
    TRANG_THAI: "",
    MATAIKHOAN: "",
    MA_LOAI_SINH_VIEN: "",
    TIEN_TAI_KHOAN: ""
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/sinhvien");
      setStudents(response.data);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách sinh viên:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = async () => {
    try {
      await axios.post("http://localhost:5000/api/sinhvien", form);
      fetchStudents();
      clearForm();
    } catch (error) {
      console.error("Lỗi khi thêm sinh viên:", error);
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      try {
        await axios.delete(`http://localhost:5000/api/sinhvien/${id}`);
        fetchStudents();
        if (isEditing && form.MA_SINH_VIEN === id) clearForm();
      } catch (error) {
        console.error("Lỗi khi xóa sinh viên:", error);
      }
    }
  };
  function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const adjusted = new Date(date.getTime() - offset * 60 * 1000); // tránh lệch múi giờ
  return adjusted.toISOString().split("T")[0]; // -> "YYYY-MM-DD"
}

  const editStudent = (sv) => {
    setForm({ ...sv,
      NGAY_SINH: formatDate(sv.NGAY_SINH),
    NGAY_VAO_TRUONG: formatDate(sv.NGAY_VAO_TRUONG),
     });
    setIsEditing(true);
  };

  const updateStudent = async () => {
    try {
      await axios.put(`http://localhost:5000/api/sinhvien/${form.MA_SINH_VIEN}`, form);
      fetchStudents();
      clearForm();
    } catch (error) {
      console.error("Lỗi khi cập nhật sinh viên:", error);
    }
  };

  const clearForm = () => {
    setForm({
      MA_SINH_VIEN: "",
      MA_LOP: "",
      HO_TEN: "",
      NGAY_SINH: "",
      GIOI_TINH: "",
      CCCD: "",
      NGAY_VAO_TRUONG: "",
      MA_HINH_THUC_DAO_TAO: "",
      TRANG_THAI: "",
      MATAIKHOAN: "",
      MA_LOAI_SINH_VIEN: "",
      TIEN_TAI_KHOAN: ""
    });
    setIsEditing(false);
  };

  return (
  <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
  <main style={{ padding: "20px" }}>
    {/* Khung chia 2 cột */}
    <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
      
      {/* ===== Cột trái: Form ===== */}
      <div style={{
        flex: "1",
        maxWidth: "300px",
        background: "#950aa1ff",
        padding: "50px",
        borderRadius: "15px",
        boxShadow: "0 0 5px rgba(180, 31, 143, 0.1)"
      }}>
        <h2>
          {isEditing
            ? `✏️ Sửa Sinh Viên [${form.MA_SINH_VIEN}]`
            : "➕ Thêm Sinh Viên"}
        </h2>

        {isEditing && (
          <input
            name="MA_SINH_VIEN"
            placeholder="Mã SV"
            value={form.MA_SINH_VIEN}
            disabled
          />
        )}

        <input name="MA_LOP" placeholder="Mã Lớp" value={form.MA_LOP} onChange={handleChange} />
        <input name="HO_TEN" placeholder="Họ Tên" value={form.HO_TEN} onChange={handleChange} />
        <input name="NGAY_SINH" type="date" value={form.NGAY_SINH} onChange={handleChange} />
        <select name="GIOI_TINH"  value={form.GIOI_TINH} onChange={handleChange}>
          <option value="">-- Chọn giới tính --</option>
          <option value="1">Nam</option>
          <option value="0">Nữ</option>
        </select>
        <input name="CCCD" placeholder="CCCD" value={form.CCCD} onChange={handleChange} />
        <input name="NGAY_VAO_TRUONG" type="date" value={form.NGAY_VAO_TRUONG} onChange={handleChange} />
        <input name="MA_HINH_THUC_DAO_TAO" placeholder="Mã Hình Thức Đào Tạo" value={form.MA_HINH_THUC_DAO_TAO} onChange={handleChange} />
        <input name="TRANG_THAI" placeholder="Trạng Thái" value={form.TRANG_THAI} onChange={handleChange} />
        <input name="MATAIKHOAN" placeholder="Mã Tài Khoản" value={form.MATAIKHOAN} onChange={handleChange} />
        <input name="MA_LOAI_SINH_VIEN" placeholder="Mã Loại Sinh Viên" value={form.MA_LOAI_SINH_VIEN} onChange={handleChange} />
        <input name="TIEN_TAI_KHOAN" placeholder="Tiền Tài Khoản" value={form.TIEN_TAI_KHOAN} onChange={handleChange} disabled />

        <button onClick={isEditing ? updateStudent : addStudent}>
          {isEditing ? "💾 Cập Nhật" : "✅ Thêm"}
        </button>
        {isEditing && <button onClick={clearForm}>❌ Hủy</button>}
      </div>

      {/* ===== Cột phải: Bảng ===== */}
      <div style={{ flex: "2", overflowX: "auto" }}>
        <h1>📋 Danh Sách Sinh Viên</h1>
        <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Mã SV</th>
              <th>Mã Lớp</th>
              <th>Họ Tên</th>
              <th>Ngày Sinh</th>
              <th>Giới Tính</th>
              <th>CCCD</th>
              <th>Ngày Vào Trường</th>
              <th>Hình Thức Đào Tạo</th>
              <th>Trạng Thái</th>
              <th>Tài Khoản</th>
              <th>Loại SV</th>
              <th>Tiền</th>
              <th>Hành Động</th>
            </tr>
          </thead>
          <tbody>
            {students.map((sv) => (
              <tr key={sv.MA_SINH_VIEN}>
                <td>{sv.MA_SINH_VIEN}</td>
                <td>{sv.MA_LOP}</td>
                <td>{sv.HO_TEN}</td>
                <td>{sv.NGAY_SINH}</td>
                <td>{sv.GIOI_TINH === 1 ? "Nam" : "Nữ"}</td>
                <td>{sv.CCCD}</td>
                <td>{sv.NGAY_VAO_TRUONG}</td>
                <td>{sv.MA_HINH_THUC_DAO_TAO}</td>
                <td>{sv.TRANG_THAI}</td>
                <td>{sv.MATAIKHOAN}</td>
                <td>{sv.MA_LOAI_SINH_VIEN}</td>
                <td>{sv.TIEN_TAI_KHOAN}</td>
                <td>
                  <button onClick={() => editStudent(sv)}>✏️ Sửa</button>
                  <button onClick={() => deleteStudent(sv.MA_SINH_VIEN)}>🗑 Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </main>
);

  </div>
);
}

export default StudentManager;
