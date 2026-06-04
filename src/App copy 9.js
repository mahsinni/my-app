import React, { useState } from 'react';
import ProductList from "./components/ProductList";
import CartSummary from "./components/CartSummary";

function App() {
    const [cartItems, setCartItems] = useState([]);

    return (
        <div style={{padding: "20px"}}>
            <h1>React 購物車</h1>
            <ProductList onConfirm={setCartItems} />
            {cartItems.length > 0 && <CartSummary items={cartItems} />}
        </div>
    );
}

export default App;
