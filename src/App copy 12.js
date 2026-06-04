import React, { useState, useEffect } from 'react'; 
import './App.css';

function MyComponent(){
  console.log("creating function component");

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [second, setSecond] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(()=>{
    console.log("Component did mount");
    alert("歡迎進入系統");
  },[]);

    useEffect(()=>{
    console.log("count changed : " + count);
    document.title = `目前計數: " ${count}`;
  },[count]);

    useEffect(()=>{
    console.log("name changed : " + name);
  },[name]);

  useEffect(()=>{
    let timer;
    if(isRunning){
      console.log("timer start");
      timer = setInterval(() => {
        setSecond((prevseconds) => prevseconds + 1);
      }, 1000);
    }
      return () => {
        console.log("timer cleanup");
        clearInterval(timer);
    };
  },[isRunning]);

    useEffect(()=>{
      return () => {
        console.log("component unmounted" );
  };
},[]);

  const addCount = (() => {
    console.log("count changed : " + count);
    
    setCount(count+1);
  });

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecond(0);
  }

  return (
    <div>
      {console.log("rendering component ")}
      <h1>useEffect延伸範例</h1>
      <h2>Count:{count}</h2>
      <button onClick={addCount}>count+1</button>
      
      <hr /> {/* 自閉合，後面不要接內容 */}

      <h2>姓名輸入</h2>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="請輸入姓名" />
      <h3>目前姓名: {name}</h3>
      
      <hr /> {/* 自閉合 */}

      {/* 計時器內容應該跟 hr 平級 */}
      <h2>計時器</h2>
      <h1>{second}秒</h1>
      <button onClick={startTimer}>開始</button>
      <button onClick={stopTimer}>停止</button>
      <button onClick={resetTimer}>重置</button>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <MyComponent />
    </div>
  );
}

export default App;