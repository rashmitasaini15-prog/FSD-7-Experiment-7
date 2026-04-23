import { useDispatch } from "react-redux";
import { addItem } from "../features/cart/cartSlice";

function ProductList() {
  const dispatch = useDispatch();

  const products = [
    { id: 1, name: "Smartphone", price: 299.99 },
    { id: 2, name: "Tablet", price: 449.99 },
    { id: 3, name: "Smartwatch", price: 199.99 }
  ];

  return (
    <div className="container">
      <h2>Products</h2>

      {products.map(p => (
        <div key={p.id} className="mb-3">
          <h5>{p.name}</h5>
          <p>${p.price}</p>

          <button
            className="btn btn-primary"
            onClick={() => dispatch(addItem(p))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;