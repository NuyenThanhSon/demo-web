import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{
      background: 'linear-gradient(90deg, #ff4d6d, #ffc300)', // Gradient hồng -> vàng
      color: 'white',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      borderBottomLeftRadius: '20px',
      borderBottomRightRadius: '20px'
    }}>
      <h2 style={{
        marginBottom: '15px',
        fontWeight: 'bold',
        textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
      }}>
        🎓 Quản Lý Sinh Viên
      </h2>
      <div>
        <Link to="/">
          <button className="button-glow" style={buttonStyle}>
            Trang chủ
          </button>
        </Link>

        <Link to="/sinhvien">
          <button className="button-glow" style={{ ...buttonStyle, marginLeft: '10px' }}>
            Danh sách SV
          </button>          
        </Link>

        <Link to="/nhanvien">
                <button className="button-glow" style={{ ...buttonStyle, marginLeft: '10px' }}>📚 Danh sách nhân viên</button>
              </Link>

        <Link to="/hinhthucdaotao">
          <button className="button-glow" style={{ ...buttonStyle, marginLeft: '10px' }}>
            Hình thức đào tạo
          </button>
        </Link>

        <Link to="/taikhoan">
          <button className="button-glow" style={{ ...buttonStyle, marginLeft: '10px' }}>
            Danh sách tài khoản
          </button>
        </Link>
      </div>
    </header>
  );
};

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '16px',
  fontWeight: 'bold',
  color: '#fff',
  background: 'rgba(255, 255, 255, 0.2)',
  border: 'none',
  borderRadius: '10px',
  backdropFilter: 'blur(10px)',
  cursor: 'pointer',
  boxShadow: '0 0 10px rgba(255, 255, 255, 0.6)',
  transition: 'transform 0.2s, box-shadow 0.2s'
};

// CSS glow effect khi hover (nên thêm vào CSS file của bạn)
const style = document.createElement('style');
style.innerHTML = `
  .button-glow:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.8);
  }
`;
document.head.appendChild(style);

export default Header;
