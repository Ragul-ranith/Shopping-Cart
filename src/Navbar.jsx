import React from "react";

function Navbar({ cartCount, openCart }) {
  return (
    <nav
      className="px-6 py-4 flex justify-between items-center shadow-md"
      style={{ backgroundColor: "#ede7ff" }}
    >
      <h1 className="text-xl font-bold text-indigo-700">
        🛒 Online Store
      </h1>
      <button
        onClick={openCart}
        className="px-6 py-2.5 cursor-pointer rounded-xl text-blue-700 text-sm font-semibold tracking-wider bg-white border border-blue-300 shadow-[inset_0_0_8px_rgba(96,165,250,0.3)] hover:shadow-[0_0_12px_rgba(96,165,250,0.5)] hover:scale-105 transition-all"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;
