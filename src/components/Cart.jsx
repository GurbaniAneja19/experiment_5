import { useDispatch, useSelector } from "react-redux";
import {
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";
import {
  selectCartItems,
  selectSubtotal,
} from "../features/cart/cartSelector";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectSubtotal);

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {items.length === 0 && <p>Cart is empty 🛍️</p>}

      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt="" />
          <div>
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
            <div className="qty">
              <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
            </div>
            <button
              className="remove"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <>
          <h3>Total: ₹ {subtotal.toFixed(2)}</h3>
          <button className="clear" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;