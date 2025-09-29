// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'; 
import Footer from './components/Footer';
import Home from './pages/Home';
import StudentManager from './pages/StudentManager';
import UserManager from './pages/UserManager';
import FormalTrainingManager from './pages/FormalTrainingManager';
import EmployeeManager from "./pages/EmployeeManager";
import BlobCursor from './components/BlobCursor'; // 👈 import vào App

function App() {
  return (
    <Router>
      {/* BlobCursor toàn cục */}
      <BlobCursor
        blobType="circle"
        fillColor="#9437ffff"
        trailCount={3}
        sizes={[60, 125, 75]}
        innerSizes={[20, 35, 25]}
        innerColor="rgba(19, 165, 233, 0.8)"
        opacities={[0.6, 0.6, 0.6]}
        shadowColor="rgba(0, 0, 0, 0.75)"
        shadowBlur={5}
        shadowOffsetX={10}
        shadowOffsetY={10}
        filterStdDeviation={30}
        useFilter={true}
        fastDuration={0.1}
        slowDuration={0.5}
      />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />

        <main style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sinhvien" element={<StudentManager />} />
            <Route path="/taikhoan" element={<UserManager />} />
            <Route path="/hinhthucdaotao" element={<FormalTrainingManager />} />
            <Route path="/nhanvien" element={<EmployeeManager />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
