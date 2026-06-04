














//import logo from './logo.svg';
import { use } from 'react';
import './App.css';
import React, { useState } from 'react';
import { useState, useEffect } from 'react';
import Gallery from './Gallery.js';
import Gallery2 from './Gallery2.js';

const post = [
  {id: 1,title: '123', content: '一二三'},
  {id: 2,title: '456', content: '四五六'},
  {id: 3,title: '789', content: '七八九'},
  {id: 4,title: '101112', content: '十十一十二'},
  {id: 5,title: '131415', content: '十三十四十五'},
];

function Hello(props) {
  return (
    <div>
      <h1>嗨, {props.name}</h1>
      <p>(值從props來，固定不動，輸入的)</p>
    </div>
  )
}
function Accept(props){
  return (
    <div>
      <h1>你現在有, {props.name}元</h1>
      <p>(接收的值是一樣從props傳來，但這個props的值本身是一個state)</p>
    </div>
  )
}
function App(){
  const [myMoney, addMoney] = useState(100);
  return (
    <div className="App">
      <Hello name="andy" />
      <Accept number={myMoney} />
      <p onClick={e =>{var currentMoney = myMoney + 100; addMoney(currentMoney);}}>更多錢</p>
    </div>
  )
}


function Blog(props) {
  const content = props.posts.map((post) =>
    <div>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
    </div>
  );
  return (
    <div>
      {content}
    </div>
  );
}

function Add1(props) {
  return (
  <>
  {props.op1} + {props.op2} = {parseInt(props.op1) + parseInt(props.op2)}
    <br />
  </>
);
}

function Sub1(props) {
  return (
  <>
  {props.op1} - {props.op2} = {parseInt(props.op1) - parseInt(props.op2)}
    <br />
  </>
);
}
function formatName(user) {
  return user.firstName + ' ' + user.lastName;
}

function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function GetGreeting(props) {
  if (props.firstName && props.lastName) {
    return <h1>Hello, {formatName(props)}!</h1>;
  }

}


function MyClock(props) {
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString(),
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <h1>Hello, world!</h1>
      <h2>It is {currentTime}.</h2>
    </div>
  );
}

function App(){
  return (
    <div>
      <Gallery />
      <Gallery2 />
      <Welcome name="Hsin-Ni" />
      <GetGreeting firstName="Hsin-Ni" lastName="Ma" />
      <Add1 op1="5" op2="6" />
      <Sub1 op1="5" op2="3" />
      <Blog posts={post} />
      <MyClock />
    </div>
  );
}


export default App; 