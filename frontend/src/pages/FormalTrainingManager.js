import React, { useEffect, useState } from "react";
import axios from "axios";

function FormalTraining() {
  const [trainings, setTrainings] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    MA_HINH_THUC_DAO_TAO: "",
    TEN_HINH_THUC_DAO_TAO: "",
    MO_TA: ""
  });

  useEffect(() => {
    fetchTrainings();
  }, []);

  // Lấy danh sách
  const fetchTrainings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/hinhthucdaotao");
      setTrainings(res.data);
    } catch (err) {
      console.error("❌ Lỗi khi lấy danh sách:", err);
    }
  };

  // Xử lý thay đổi input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Thêm mới
  const addTraining = async () => {
    try {
      await axios.post("http://localhost:5000/api/hinhthucdaotao", form);
      fetchTrainings();
      clearForm();
    } catch (err) {
      console.error("❌ Lỗi khi thêm:", err);
    }
  };

  // Cập nhật
  const updateTraining = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/hinhthucdaotao/${form.MA_HINH_THUC_DAO_TAO}`,
        form
      );
      fetchTrainings();
      clearForm();
    } catch (err) {
      console.error("❌ Lỗi khi cập nhật:", err);
    }
  };

  // Xóa
  const deleteTraining = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
      try {
        await axios.delete(`http://localhost:5000/api/hinhthucdaotao/${id}`);
        fetchTrainings();
        if (isEditing && form.MA_HINH_THUC_DAO_TAO === id) clearForm();
      } catch (err) {
        console.error("❌ Lỗi khi xóa:", err);
      }
    }
  };

  // Sửa
  const editTraining = (t) => {
    setForm({ ...t });
    setIsEditing(true);
  };

  // Hủy/clear form
  const clearForm = () => {
    setForm({
      MA_HINH_THUC_DAO_TAO: "",
      TEN_HINH_THUC_DAO_TAO: "",
      MO_TA: ""
    });
    setIsEditing(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <main style={{ padding: "20px" }}>
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
          {/* ==== Cột trái: Form ==== */}
          <div
            style={{
              flex: "1",
              maxWidth: "300px",
              background: "#950aa1ff",
              padding: "40px",
              borderRadius: "15px",
              boxShadow: "0 0 5px rgba(180, 31, 143, 0.1)"
            }}
          >
            <h2>
              {isEditing
                ? `✏️ Sửa Hình Thức [${form.MA_HINH_THUC_DAO_TAO}]`
                : "➕ Thêm Hình Thức"}
            </h2>

            {isEditing && (
              <input
                name="MA_HINH_THUC_DAO_TAO"
                placeholder="Mã Hình Thức"
                value={form.MA_HINH_THUC_DAO_TAO}
                disabled
              />
            )}

            <input
              name="TEN_HINH_THUC_DAO_TAO"
              placeholder="Tên Hình Thức"
              value={form.TEN_HINH_THUC_DAO_TAO}
              onChange={handleChange}
            />
            <input
              name="MO_TA"
              placeholder="Mô tả"
              value={form.MO_TA}
              onChange={handleChange}
            />

            <button onClick={isEditing ? updateTraining : addTraining}>
              {isEditing ? "💾 Cập Nhật" : "✅ Thêm"}
            </button>
            {isEditing && <button onClick={clearForm}>❌ Hủy</button>}
          </div>

          {/* ==== Cột phải: Bảng ==== */}
          <div style={{ flex: "2", overflowX: "auto" }}>
            <h1>📋 Danh Sách Hình Thức Đào Tạo</h1>
            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Tên Hình Thức</th>
                  <th>Mô Tả</th>
                  <th>Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {trainings.map((t) => (
                  <tr key={t.MA_HINH_THUC_DAO_TAO}>
                    <td>{t.MA_HINH_THUC_DAO_TAO}</td>
                    <td>{t.TEN_HINH_THUC_DAO_TAO}</td>
                    <td>{t.MO_TA}</td>
                    <td>
                      <button onClick={() => editTraining(t)}>✏️ Sửa</button>
                      <button
                        onClick={() => deleteTraining(t.MA_HINH_THUC_DAO_TAO)}
                        style={{ marginLeft: "10px", color: "red" }}
                      >
                        🗑 Xóa
                      </button>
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

export default FormalTraining;
