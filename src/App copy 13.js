import React, { useState, useMemo } from 'react'; 
import './App.css';

function App() {
  const [state, setState] = useState(0);
  const [state2, setState2] = useState(0);

  const memoizedValue = useMemo(() => {
    console.log("重新產生亂數");
    return (Math.random() * 100).toFixed(3);
  }, [state]);

  return (
    <>
    {console.log("rendering")}
    <h1>useMemo 亂數範例</h1>
    <h2>亂數值: {memoizedValue}</h2>
    <p>state: {state}</p>
    <p>state2: {state2}</p>
    <button onClick={() => setState(state + 1)}>改變state(重新產生亂數)</button>
    <button onClick={() => setState2(state2 + 1)}>改變state(不重新產生亂數)</button>
    </>
  );
}

export default App;