import React, { useState, useMemo } from 'react';
import './App.css';

function App() {
  // 1. 定義狀態：蘋果數量、草莓數量、以及下方的備註文字
  const [appleCount, setAppleCount] = useState(0);
  const [strawberryCount, setStrawberryCount] = useState(0);
  const [note, setNote] = useState("");

  // 2. 使用 useMemo 計算總金額
  // 只有當 appleCount 或 strawberryCount 改變時，才會執行裡面的計算邏輯
  const totalAmount = useMemo(() => {
    console.log("🔥 重新計算購物車總金額...");
    return (appleCount * 50 + strawberryCount * 80).toFixed(2);
  }, [appleCount, strawberryCount]);

  return (
    <div className="container">
      {console.log("🎨 rendering 組件渲染中")}
      <h1>useMemo 雙商品購物車範例</h1>

      <div className="product-card-container">
        {/* 蘋果卡片 */}
        <div className="product-card">
          <img src="https://cdn-icons-png.flaticon.com/512/415/415733.png" alt="蘋果" width="100" />
          <h2>蘋果</h2>
          <p>單價：50 元</p>
          <p>數量：{appleCount}</p>
          <button onClick={() => setAppleCount(appleCount + 1)}>增加數量</button>
          <button onClick={() => setAppleCount(Math.max(0, appleCount - 1))}>減少數量</button>
        </div>

        {/* 草莓卡片 */}
        <div className="product-card">
          <img src="https://cdn-icons-png.flaticon.com/512/590/590685.png" alt="草莓" width="100" />
          <h2>草莓</h2>
          <p>單價：80 元</p>
          <p>數量：{strawberryCount}</p>
          <button onClick={() => setStrawberryCount(strawberryCount + 1)}>增加數量</button>
          <button onClick={() => setStrawberryCount(Math.max(0, strawberryCount - 1))}>減少數量</button>
        </div>
      </div>

      <hr />
      <h2>購物車總金額：{totalAmount} 元</h2>

      <div className="note-section">
        <input 
          type="text" 
          value={note} 
          onChange={(e) => setNote(e.target.value)} 
          placeholder="輸入備註（不會觸發總額計算）" 
        />
        <p>備註：{note}</p>
      </div>
    </div>
  );
}

export default App;