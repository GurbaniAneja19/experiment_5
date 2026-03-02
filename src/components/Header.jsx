import { useSelector } from "react-redux";
import { selectTotalItems } from "../features/cart/cartSelector";
const Header = () => {
  const totalItems = useSelector(selectTotalItems);

  return (
    <header className="header">
      <h1>🛒 ShopSmart</h1>
      <div className="cart-count">
        Cart Items: <span>{totalItems}</span>
      </div>
    </header>
  );
};

export default Header;