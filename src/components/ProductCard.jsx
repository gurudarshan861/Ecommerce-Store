import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-5 hover:scale-105 transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-60 object-contain mb-5"
      />

      <h2 className="text-lg font-bold mb-3 line-clamp-2">{product.title}</h2>

      <p className="text-gray-500 mb-4 capitalize">{product.category}</p>

      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-blue-600">${product.price}</h3>

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
