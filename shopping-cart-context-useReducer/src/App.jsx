import Header from "./components/Header.jsx";
import Shop from "./components/Shop.jsx";
import { DUMMY_PRODUCTS } from "./dummy-products.js";
import Product from "./components/Product.jsx";
import CartContextProvider from "./store/shopping-cart-context.jsx";

function App() {
  // return (
  //   <>
  //     <CartContext value={ctxValue}>
  //       {/* <CartContext.Provider></CartContext.Provider>  if using React < 19*/}
  //       <Header/>
  //       <Shop>
  //         {DUMMY_PRODUCTS.map((product) => (
  //           <li key={product.id}>
  //             <Product {...product} />
  //           </li>
  //         ))}
  //       </Shop>
  //     </CartContext>
  //   </>
  // );

  return (
    <CartContextProvider>
      <Header />
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </Shop>
    </CartContextProvider>
  );
}

export default App;
