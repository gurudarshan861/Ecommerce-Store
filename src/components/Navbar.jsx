import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">ShopEase</h1>

        <div className="bg-blue-600 px-5 py-2 rounded-full text-lg font-semibold">
          Cart: {cart.length}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
