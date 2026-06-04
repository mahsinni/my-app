import './App.css';
import React from 'react';
function Compon(props){
  return(
    <h1>A Component.{props.item}</h1>
  );
}

function App(){
  return (
    <div className="App">
      <main>
      <Compon item="A"/>
      <Compon item="B"/>
      <Compon item="C"/>
      <Compon item="D"/>
      </main>
    </div>
  );
}
export default App;


