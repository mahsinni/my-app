import React, { useState } from "react";
import './App.css'; // 這行很重要，它負責把樣式拉進來

function App() {
    const students = [
        { name: "Sophie", id: "110123456" },
        { name: "John", id: "110654321" },
        { name: "Alice", id: "110987654" }
    ];

    const [index, setIndex] = useState(0);

    const handlePrev = () => {
        setIndex((prev) => (prev === 0 ? students.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setIndex((prev) => (prev === students.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="card-container">
            <div className="card-shared">
                <h1 className="card-title">React 卡片練習</h1>
                <p className="card-subtitle">點擊按鈕切換學生資料</p>

                <div className="content-box">
                    <p className="data-item">
                        學生姓名: <strong>{students[index].name}</strong>
                    </p>
                    <p className="data-item">
                        學號: {students[index].id}
                    </p>
                </div>

                <div className="btn-group">
                    <button className="btn-shared btn-pink" onClick={handlePrev}>
                        上一筆
                    </button>
                    <button className="btn-shared btn-blue" onClick={handleNext}>
                        下一筆
                    </button>
                </div>
            </div>
        </div>
    );
}

export default App;