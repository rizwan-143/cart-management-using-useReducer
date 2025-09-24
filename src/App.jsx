import CartProvider from "./context/CartProvider"
import Products from "./Products/Products"

function App(){
  return (
    <>

    <CartProvider>
      <Products/>
    </CartProvider>

    </>
  )
}

export default App