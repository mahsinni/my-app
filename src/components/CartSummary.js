import React from "react";

const CartSummary = ({ items }) => {
    const total = items.reduce((sum, item) => sum + item.total, 0);

    return (
        <div style={{ marginTop: "20px" }}>
            <h2>購物清單</h2>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>
                        {item.name} x {item.quantity} = ${item.total}
                    </li>
                ))}
            </ul>
            <h3>總金額: ${total}</h3>
        </div>
    );
};
export default CartSummary;