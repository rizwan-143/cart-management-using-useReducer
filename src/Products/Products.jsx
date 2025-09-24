import { useContext } from "react";
import { CartContext } from "../context/CartContext";
function Products() {

  const {dispatch} = useContext(CartContext)
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    category: "Electronics",
    image: "https://picsum.photos/400/300?random=1",
    inStock: true,
  },
  {
    id: 2,
    name: "Smartwatch",
    price: 129.99,
    category: "Electronics",
    image: "https://picsum.photos/400/300?random=2",
    inStock: false,
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 39.99,
    category: "Accessories",
    image: "https://picsum.photos/400/300?random=3",
    inStock: true,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 89.99,
    category: "Accessories",
    image: "https://picsum.photos/400/300?random=4",
    inStock: true,
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 49.99,
    category: "Electronics",
    image: "https://picsum.photos/400/300?random=5",
    inStock: false,
  },
  {
    id: 6,
    name: "Running Shoes",
    price: 74.99,
    category: "Fashion",
    image: "https://picsum.photos/400/300?random=6",
    inStock: true,
  },
  {
    id: 7,
    name: "Backpack",
    price: 34.99,
    category: "Fashion",
    image: "https://picsum.photos/400/300?random=7",
    inStock: true,
  },
  {
    id: 8,
    name: "Sunglasses",
    price: 19.99,
    category: "Fashion",
    image: "https://picsum.photos/400/300?random=8",
    inStock: false,
  },
  {
    id: 9,
    name: "Water Bottle",
    price: 14.99,
    category: "Accessories",
    image: "https://picsum.photos/400/300?random=9",
    inStock: true,
  },
  {
    id: 10,
    name: "Laptop Stand",
    price: 29.99,
    category: "Office",
    image: "https://picsum.photos/400/300?random=10",
    inStock: true,
  },
];


  return (
    <>
      {/* <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {products.map((product, index) => (
          <div
            key={`${index}_${product.name}`}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-600">${product.price}</p>
              <span className="text-sm text-indigo-500">{product.category}</span>
            </div>
          </div>
        ))}
      </div> */}


 <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <p className="text-gray-600">${product.price}</p>
            <span className="text-sm text-indigo-500 block mb-2">
              {product.category}
            </span>

            {/* Add to cart button */}
            {product.inStock ? (
              <button
                onClick={() =>
                  dispatch({ type: "ADD_ITEM", payload: { ...product, quantity: 1 } })
                }
                className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
              >
                Add to Cart
              </button>
            ) : (
              <button
                disabled
                className="bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}
          </div>
        </div>
      ))}
    </div>





    </>
  )
}

export default Products