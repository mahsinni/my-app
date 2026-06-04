import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// --- 頁面組件 ---

// 1. 首頁：顯示目前寵物狀態
const Home = () => (
  <div style={{ textAlign: 'center' }}>
    <h1>🌱 我的小盆栽</h1>
    <div style={{ fontSize: '100px' }}>🌵</div>
    <p>目前狀態：待機中</p>
    <Link to="/timer"><button style={styles.btn}>前往專注</button></Link>
  </div>
);

// 2. 計時器頁面：練習番茄鐘邏輯
const Timer = () => (
  <div style={{ textAlign: 'center' }}>
    <h1>⏱️ 專注計時器</h1>
    <p>正在努力生長中... 不要離開頁面喔！</p>
    <div style={{ fontSize: '48px', margin: '20px' }}>25:00</div>
    <Link to="/"><button style={{...styles.btn, backgroundColor: '#ff4d4d'}}>放棄並返回</button></Link>
  </div>
);

// 3. 圖覽頁面
const Gallery = () => (
  <div style={{ textAlign: 'center' }}>
    <h1>🖼️ 植物圖鑑</h1>
    <p>這裡記錄你養成的所有成果</p>
    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '40px' }}>
      <span>🌻</span> <span>🌲</span> <span>🌹</span>
    </div>
  </div>
);

// --- 主程式 ---
function App() {
  return (
    <Router>
      <nav style={styles.nav}>
        <Link to="/" style={styles.link}>首頁</Link>
        <Link to="/timer" style={styles.link}>專注</Link>
        <Link to="/gallery" style={styles.link}>圖鑑</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/timer" element={<Timer />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </Router>
  );
}

// 簡單樣式
const styles = {
  nav: {
    padding: '15px',
    backgroundColor: '#282c34',
    display: 'flex',
    justifyContent: 'center',
    gap: '20px'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold'
  },
  btn: {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px'
  }
};

export default App;