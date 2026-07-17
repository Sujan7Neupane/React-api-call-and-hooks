import React, { useContext, useState } from "react";
import { product } from "../data/product.js";
import { CartContext } from "../context/cartContext.jsx";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../slices/cartSlice.js";

const ProductDisplay = () => {
  const [data, setData] = useState(product);
  console.log(data);

  // console.log(data);

  // const { cart, setCart } = useContext(CartContext);
  // console.log(cart);

  const dispatch = useDispatch();

  const { cart } = useSelector((state) => state.cart);
  console.log(cart);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data.map((item) => (
        <div
          key={item.id}
          className="border rounded-lg shadow-md p-4 hover:shadow-lg transition"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover rounded-md"
          />

          <h2 className="text-xl font-semibold mt-3">{item.name}</h2>

          <p className="text-gray-500">{item.category}</p>

          <p className="mt-2 text-lg font-bold">
            {item.currency} {item.price}
          </p>

          <p className="text-sm text-gray-600">Brand: {item.brand}</p>

          <p className="text-sm text-gray-600">
            Rating:{item.rating} ({item.reviews} reviews)
          </p>

          <p className="text-sm mt-2">{item.description}</p>

          <p
            className={`mt-3 font-semibold ${
              item.isAvailable ? "text-green-600" : "text-red-600"
            }`}
          >
            {item.isAvailable ? "In Stock" : "Out of Stock"}
          </p>
          <button
            className="border p-2 rounded mt-2 cursor-pointer bg-amber-400 text-white hover:bg-amber-300"
            onClick={() =>
              dispatch(
                addToCart({
                  id: item.id,
                  name: item.name,
                  category: item.category,
                  price: item.price,
                  image: item.image,
                  qty: 1,
                }),
              )
            }
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductDisplay;

// Using context api
{
  /* <button
  className="border p-2 rounded mt-2 cursor-pointer bg-amber-400 text-white hover:bg-amber-300"
  onClick={() =>
    setCart([
      ...cart,
      {
        name: item.name,
        price: item.price,
        id: Date.now(),
        image: item.image,
      },
    ])
  }
>
  Add to Cart
</button>; */
}
