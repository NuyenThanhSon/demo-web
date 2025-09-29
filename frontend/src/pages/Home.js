import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; // Nếu bạn để CSS riêng

const Home = () => {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h2>🏠 <b>Trang chủ</b></h2>
      <p>Chào mừng bạn đến với hệ thống quản lý sinh viên.</p>

      <Link to="/sinhvien">
        <button className="button-glow"><span>🔍 Danh sách sinh viên</span></button>
      </Link>

      <Link to="/taikhoan">
        <button className="button-glow"><span>🔍 Danh sách tài khoản</span></button>
      </Link>
      
       <Link to="/hinhthucdaotao">
        <button className="button-glow"><span>🔍 Danh sách Hình thức đào tạo</span></button>
      </Link>

        <Link to="/nhanvien">
        <button className="button-glow">📚 Danh sách nhân viên</button>
      </Link>

      <Link to="/khac">
        <button className="button-glow">📚 Trang khác</button>
      </Link>
    </div>
    
  );
};

export default Home;
