import React from "react";

function CartModal({ cart, removeFromCart, closeCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-2 hover:bg-gray-50 p-2 rounded"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="h-16 w-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-700">₹{item.price}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4 border-t pt-4">
              <h3 className="text-lg font-semibold">Total:</h3>
              <p className="text-xl font-bold">₹{total.toFixed(2)}</p>
            </div>
          </>
        )}

        <button
          onClick={closeCart}
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
        >
          ✖
        </button>
      </div>
    </div>
  );
}

export default CartModal;
