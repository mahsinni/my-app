import React, { useState } from "react";
export default function Numbers() {
    const [number, setNumber] = useState(0);

    return (
        <>
            <button onClick={() => { setNumber(number + 1) }}>加一</button>
            <p>{number}</p>
            <button onClick={() => { setNumber(number - 1) }}>減一</button>
        </>
    );
}
export function NumbersWithLimiByHTML() {
    const [number, setNumber] = useState(0);
    return (
        <> 
            {number < 15 && <button onClick={() => { setNumber(number + 1) }}>加一</button>}
            <p>{number}</p>
            {number > 0 && <button onClick={() => { setNumber(number - 1) }}>減一</button>}
        </>
    );
}
export function NumbersWithLimiByCSS() {
    const [number, setNumber] = useState(0);
    return (
        <>
            <button 
                style={{ visibility: number >= 15 ? "hidden" : "visible" }} 
                onClick={() => { setNumber(number + 1) }}
            >
                加一
            </button>
            <p>{number}</p>
            <button 
                style={{ visibility: number <= 0 ? "hidden" : "visible" }} 
                onClick={() => { setNumber(number - 1) }}
            >
                減一
            </button>
        </>
    );
}