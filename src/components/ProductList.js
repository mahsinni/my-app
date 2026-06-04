import React,{useState} from "react";
import products from "./data/products";

const ProductList = ({ onConfirm }) => {
    const [quantity, setQuantity] = useState(
        products.reduce((acc, product) => {
            acc[product.id] = 0;
            return acc;
        }, {})
    );

    const handleChange = (id, value) => {
        const qty = Math.max(0, parseInt(value) || 0);
        setQuantity({ ...quantity, [id]: qty });
    };

    const increment = (id) => {
        setQuantity({ ...quantity, [id]: quantity[id] + 1 });
    };

    const decrement = (id) => {
        setQuantity({ ...quantity, [id]: Math.max(0, quantity[id] - 1) });
    };

    const confirmSelection = () => {
        const selectedItems = products
            .filter((p) => quantity[p.id] > 0)
            .map((p) => ({ ...p,
            quantity: quantity[p.id] 
        }));
        onConfirm(selectedItems);
    };

    return (
        <div>
            {products.map((product) => (
                <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
                    <img src={product.image} alt={product.name} width="150" />
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p>價格: ${product.price}</p>
                    <div>
                        <button onClick={() => decrement(product.id)}>-</button>
                        <input
                            type="number"
                            value={quantity[product.id]}
                            onChange={(e) => handleChange(product.id, e.target.value)}
                            style={{ width: "50px", textAlign: "center" }}
                        />
                        <button onClick={() => increment(product.id)}>+</button>
                    </div>
                </div>
            ))}
            <button onClick={confirmSelection}>確認購物車</button>
        </div>
    );
};
export default ProductList;

