import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Salads() {
  const [salads, setSalads] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("https://ad283264b8d30892.mokky.dev/salad")
      .then((res) => res.json())
      .then((data) => setSalads(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="page">
      <h1>Salads</h1>

      <div className="products-grid">
        {salads.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
            <button onClick={() => addToCart(item)}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
