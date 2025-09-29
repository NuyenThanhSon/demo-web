import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

function UserManager() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    MATAIKHOAN: "",
    MATKHAU: "",
    LOAITAIKHOAN: "",
    TRANGTHAI: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showTablePasswords, setShowTablePasswords] = useState(false);

  const columns = [
    { header: "STT", cell: ({ row }) => row.index + 1 },
    { header: "Tên đăng nhập", accessorKey: "MATAIKHOAN" },
    {
      header: "Mật khẩu",
      accessorKey: "MATKHAU",
      cell: (info) => (showTablePasswords ? info.getValue() : "******"),
    },
    { header: "Loại tài khoản", accessorKey: "LOAITAIKHOAN" },
    { header: "Trạng thái", accessorKey: "TRANGTHAI" },
    {
      header: "Hành động",
      cell: ({ row }) => {
        const TRANGTHAItk = row.original.TRANGTHAI;
        const label =
          TRANGTHAItk === null
            ? "❌ Không hợp lệ"
            : TRANGTHAItk == 1
            ? "🚫 Vô hiệu hóa"
            : "✅ Kích hoạt";
        return (
          <div style={{ display: "flex", justifyContent: "center" }}>
            {TRANGTHAItk === null ? (
              <button className="button-glow" onClick={() => deleteUsers(row.original.MATAIKHOAN)}>
                🗑 Xóa
              </button>
            ) : (
              <button className="button-glow" onClick={() => updateTRANGTHAI(row.original.MATAIKHOAN)}>
                {label}
              </button>
            )}
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/taikhoan");
      setData(response.data);
    } catch (error) {
      console.error("Lỗi khi tải tài khoản:", error);
    }
  };

  const deleteUsers = async (username) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xoá tài khoản ${username}?`))
      return;
    try {
      await axios.delete(`http://localhost:5000/api/taikhoan/${username}`);
      fetchUsers();
      clearForm();
    } catch (error) {
      console.error("Lỗi khi xoá tài khoản:", error);
    }
  };

  const updateTRANGTHAI = async (username) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/taikhoan/updateTRANGTHAI/${username}`
      );
      alert(response.data.message);
      fetchUsers();
    } catch (error) {
      console.error("Lỗi khi cập nhật loại tài khoản:", error);
      alert("❌ Lỗi khi cập nhật loại tài khoản!");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/taikhoan", form);
      fetchUsers();
      clearForm();
      alert("✅ Tài khoản đã được thêm!");
    } catch (error) {
      console.error("Lỗi khi thêm tài khoản:", error);
      alert("❌ Lỗi khi thêm tài khoản!");
    }
  };

  const clearForm = () => {
    setForm({
      MATAIKHOAN: "",
      MATKHAU: "",
      LOAITAIKHOAN: "",
      TRANGTHAI: "",
    });
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>🔐 Quản lý tài khoản</h2>
        <button onClick={() => setShowTablePasswords((prev) => !prev)}>
          {showTablePasswords ? "🙈 Ẩn mật khẩu" : "👁 Hiện mật khẩu"}
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="MATAIKHOAN"
          placeholder="Tên đăng nhập"
          value={form.MATAIKHOAN}
          onChange={handleChange}
          required
        />
        <div style={{ position: "relative", display: "inline-block" }}>
          <input
            type={showPassword ? "text" : "password"}
            name="MATKHAU"
            placeholder="Mật khẩu"
            value={form.MATKHAU}
            onChange={handleChange}
            required
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>
        <input
          type="number"
          name="LOAITAIKHOAN"
          placeholder="Loại tài khoản (số)"
          value={form.LOAITAIKHOAN}
          onChange={handleChange}
          required
        />
        <button className="button-glow" type="submit">➕ Thêm tài khoản</button>
      </form>

      {/* Table */}
      <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} style={{ padding: "8px" }}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  style={{ textAlign: "center", padding: "8px" }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManager;
