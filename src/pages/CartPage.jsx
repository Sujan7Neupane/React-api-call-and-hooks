import React, { useContext } from "react";
import { CartContext } from "../context/cartContext";
import { useSelector } from "react-redux";

const CartPage = () => {
  const { cart } = useSelector((state) => state.cart);
  // const { cart } = useContext(CartContext);

  // console.log(cart);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border rounded-lg p-4 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-md"
              />

              <div className="flex-1">
                <h2 className="text-lg font-semibold">{item.name}</h2>

                <p className="text-gray-600">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartPage;
