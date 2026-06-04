import React,{useState}from "react";

export default function InputTexts(){
    const [memberID, setID] = useState("Sophie");
    const [memberPW, setPW] = useState("Sophie@nkust");
    const maskPassword = (password) => {
        return "*".repeat(password.length);
    };

    return (
        <>
        <input type="text" placeholder="請輸入帳號" value={memberID} onChange={(e)=>{setID(e.target.value)}}></input>
        <p>帳號::{memberID}</p>
        <input type="password" placeholder="請輸入密碼" value={memberPW} onChange={(e)=>{setPW(e.target.value)}}></input>
        <p>密碼::{maskPassword(memberPW)}</p>
        </>
    );
}
