import './App.css';
import { React, useState, useRef } from 'react';

function App(){

  const txtTitle = useRef();
  const hexColor = useRef();

  const submit = e =>{
    e.preventDefault();
    const title = txtTitle.current.value;
    const color = hexColor.current.value;
    console.log("submit");
    console.log("title:"+title+".collor:"+ color);
    txtTitle.current.value="";
    hexColor.current.value="#000000";
}
return(
  <div classsName='App'>
    <form onSubmit={submit}>
      <input ref={txtTitle}
        type="text"
        required/><br/>
      <input ref={hexColor}
        type="color"
        required/><br/>
        <input type="submit" title='送出'/>
      </form>
    </div>
)}