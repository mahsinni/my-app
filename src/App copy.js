






import './App.css';
import React from 'react';
function Compon(props){
  return(
    <ul>
      <li>
        <h3 align="left">Student's number:{props.item} Student's name: {props.item1} Student's gender: {props.item2}</h3>
      </li>
    </ul>
  );
}

const compons = Array.from({length:3});
var list1 = ["001","002","003"];
var list2 = ["Andy","Bob","Cindy"];
var list3 = ["Male","Female","Male"];

function App(){
  return (
    <div className="App">
      <main>
        {compons.map((_,index)=>(
          <Compon item={list1[index]} item1={list2[index]} item2={list3[index]}/>))  }
          <hr></hr>
          <ol>
            {compons.map((_,index)=>(
              <li key={index}>
                <h3 align="left">Student's number:{list1[index]} Student's name: {list2[index]} Student's gender: {list3[index]}</h3>
              </li>
            ))}
          </ol>
      </main>
    </div>
  );
}
export default App;


