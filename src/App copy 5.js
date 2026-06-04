import './App.css';
import React, { useState } from 'react';

function Hello(props){
  return(
    <div>
      <h1>嗨，{props.name}</h1>
      <p>(值從props來，固定不動，輸入的)</p>
    </div>
  )
}

function Accept(props){
  return(
    <div>
      <h1>你現在有，{props.number}元</h1>
      <p>(這個金額是從props傳來，但來源是state)</p>
    </div>
  )
}

function App(){

  const [myMoney, addMoney] = useState(900);
  const [inputMoney, setInputMoney] = useState("");
  const [msg, setMsg] = useState("");

  return (

    <div className="App">

      <Hello name="andy"/>

      <Accept number={myMoney}/>

      <hr/>

      <h2>存款</h2>

      <input 
        type="number"
        placeholder="請輸入存款金額"
        value={inputMoney}
        onChange={(e)=>{
          setInputMoney(e.target.value)
        }}
      />

      <button onClick={()=>{
        addMoney(myMoney + Number(inputMoney))
        setMsg("存款成功")
        setInputMoney("")
      }}>
        存款
      </button>

      <h2>提款</h2>

      <input 
        type="number"
        placeholder="請輸入提款金額"
        value={inputMoney}
        onChange={(e)=>{
          setInputMoney(e.target.value)
        }}
      />

      <button onClick={()=>{
        if(myMoney >= Number(inputMoney)){
          addMoney(myMoney - Number(inputMoney))
          setMsg("提款成功")
        }
        else{
          setMsg("餘額不足")
        }

        setInputMoney("")
      }}>
        提款
      </button>

      <p style={{color:"red"}}>{msg}</p>

    </div>

  );
}

export default App;