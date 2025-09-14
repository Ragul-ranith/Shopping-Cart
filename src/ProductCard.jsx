import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div
      className="rounded-lg overflow-hidden hover:shadow-lg transition-transform transform hover:scale-105"
      style={{ backgroundColor: "#ede7ff" }}
    >
      <img
        src={product.images[0]}
        alt={product.title}
        className="h-56 w-full object-cover rounded-t-md"
      />
      <div className="p-4">
        <h2 className="text-sm font-semibold line-clamp-2">{product.title}</h2>
        <p className="text-lg font-bold mt-2">₹{product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full px-6 py-2.5 rounded-md text-slate-900 text-sm cursor-pointer font-semibold tracking-wide border-0 outline-0 bg-gradient-to-tr from-blue-100 via-blue-300 to-sky-400 transition-all duration-300 ease-in-out hover:from-sky-500 hover:via-indigo-500 hover:to-purple-600 hover:text-white hover:shadow-xl hover:scale-105"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
