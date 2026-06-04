import './App.css';
import React from 'react';
function Compon(props){
  return(
    <h1>A Component.{props.item}</h1>
  );
}

const compons = Array.from({length:5});

function App(){
  return (
    <div className="App">
      <main>
      {compons.map(()=>(<Compon item="item"/>))}
      </main>
    </div>
  );
}
export default App;


