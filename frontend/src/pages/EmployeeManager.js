import React, { useEffect, useState } from "react";
import axios from "axios";

function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [form, setForm] = useState({
    MA_NHAN_VIEN: "",
    HO_TEN: "",
    NGAY_SINH: "",
    GIOI_TINH: "",
    EMAIL: "",
    SDT: "",
    MA_LOAI_NHAN_VIEN: "",
    CCCD: "",
    MATAIKHOAN: ""
  });

  // --- Fetch tất cả nhân viên ---
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/nhanvien");
      setEmployees(res.data);
    } catch (err) {
      console.error("Lỗi khi lấy danh sách nhân viên:", err);
    }
  };

  useEffect(() => {
    fetchEmployees(); // load ban đầu
  }, []);

  // --- Form handlers ---
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formatDate = (value) => {
    if (!value) return "";
    const d = new Date(value);
    const offset = d.getTimezoneOffset();
    const adj = new Date(d.getTime() - offset * 60 * 1000);
    return adj.toISOString().split("T")[0];
  };

  const addEmployee = async () => {
    try {
      await axios.post("http://localhost:5000/api/nhanvien", form);
      fetchEmployees();
      clearForm();
    } catch (err) {
      console.error("Lỗi khi thêm nhân viên:", err);
    }
  };

  const editEmployee = (nv) => {
    setForm({
      ...nv,
      NGAY_SINH: formatDate(nv.NGAY_SINH),
    });
    setIsEditing(true);
  };

  const updateEmployee = async () => {
    try {
      await axios.put(`http://localhost:5000/api/nhanvien/${form.MA_NHAN_VIEN}`, form);
      fetchEmployees();
      clearForm();
    } catch (err) {
      console.error("Lỗi khi cập nhật nhân viên:", err);
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa nhân viên này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/nhanvien/${id}`);
        fetchEmployees();
        if (isEditing && form.MA_NHAN_VIEN === id) clearForm();
      } catch (err) {
        console.error("Lỗi khi xóa nhân viên:", err);
      }
    }
  };

  const clearForm = () => {
    setForm({
      MA_NHAN_VIEN: "",
      HO_TEN: "",
      NGAY_SINH: "",
      GIOI_TINH: "",
      EMAIL: "",
      SDT: "",
      MA_LOAI_NHAN_VIEN: "",
      CCCD: "",
      MATAIKHOAN: ""
    });
    setIsEditing(false);
  };

  // --- Filter employees trực tiếp trên client ---
  const filteredEmployees = employees.filter(nv =>
    nv.HO_TEN.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <main style={{ padding: "20px" }}>
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>

          {/* ===== Form ===== */}
          <div style={{
            flex: "1",
            maxWidth: "300px",
            background: "#0a84a1",
            padding: "40px",
            borderRadius: "15px",
            boxShadow: "0 0 5px rgba(0,0,0,0.1)"
          }}>
            <h2>
              {isEditing
                ? `✏️ Sửa Nhân Viên [${form.MA_NHAN_VIEN}]`
                : "➕ Thêm Nhân Viên"}
            </h2>

            {isEditing && (
              <input
                name="MA_NHAN_VIEN"
                value={form.MA_NHAN_VIEN}
                disabled
              />
            )}

            <input name="HO_TEN" placeholder="Họ Tên" value={form.HO_TEN} onChange={handleChange} />
            <input name="NGAY_SINH" type="date" value={form.NGAY_SINH} onChange={handleChange} />
            <select name="GIOI_TINH" value={form.GIOI_TINH} onChange={handleChange}>
              <option value="">-- Chọn giới tính --</option>
              <option value="1">Nam</option>
              <option value="0">Nữ</option>
            </select>
            <input name="EMAIL" placeholder="Email" value={form.EMAIL} onChange={handleChange} />
            <input name="SDT" placeholder="Số điện thoại" value={form.SDT} onChange={handleChange} />
            <input name="MA_LOAI_NHAN_VIEN" placeholder="Mã Loại NV" value={form.MA_LOAI_NHAN_VIEN} onChange={handleChange} />
            <input name="CCCD" placeholder="CCCD" value={form.CCCD} onChange={handleChange} />
            <input name="MATAIKHOAN" placeholder="Mã Tài Khoản" value={form.MATAIKHOAN} onChange={handleChange} />

            <button onClick={isEditing ? updateEmployee : addEmployee}>
              {isEditing ? "💾 Cập Nhật" : "✅ Thêm"}
            </button>
            {isEditing && <button onClick={clearForm}>❌ Hủy</button>}
          </div>

          {/* ===== Table ===== */}
          <div style={{ flex: "2", overflowX: "auto" }}>
            <h1>📋 Danh Sách Nhân Viên</h1>

            {/* Input tìm kiếm live */}
            <div style={{ marginBottom: "10px" }}>
              <input
                type="text"
                placeholder="Tìm theo họ tên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: "5px", width: "100%" }}
              />
            </div>

            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th>Mã NV</th>
                  <th>Họ Tên</th>
                  <th>Ngày Sinh</th>
                  <th>Giới Tính</th>
                  <th>Email</th>
                  <th>SDT</th>
                  <th>Loại NV</th>
                  <th>CCCD</th>
                  <th>Mã Tài Khoản</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((nv) => (
                  <tr key={nv.MA_NHAN_VIEN}>
                    <td>{nv.MA_NHAN_VIEN}</td>
                    <td>{nv.HO_TEN}</td>
                    <td>{nv.NGAY_SINH}</td>
                    <td>{nv.GIOI_TINH === 1 ? "Nam" : "Nữ"}</td>
                    <td>{nv.EMAIL}</td>
                    <td>{nv.SDT}</td>
                    <td>{nv.MA_LOAI_NHAN_VIEN}</td>
                    <td>{nv.CCCD}</td>
                    <td>{nv.MATAIKHOAN}</td>
                    <td>
                      <button onClick={() => editEmployee(nv)}>✏️ Sửa</button>
                      <button onClick={() => deleteEmployee(nv.MA_NHAN_VIEN)}>🗑 Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </main>
    </div>
  );
}

export default EmployeeManager;
