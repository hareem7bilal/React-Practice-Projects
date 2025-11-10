import { useDispatch, useSelector } from "react-redux";
import Cart from "./components/Cart/Cart";
import Layout from "./components/Layout/Layout";
import Products from "./components/Shop/Products";
import { Fragment, useEffect } from "react";
import Notification from "./components/UI/Notification";
import { fetchCartData, sendCartData } from "./store/cart-actions";

// defined it outside the component so it is not reinitialised when the component rerenders again, but initialised when this file is parsed for the first time
let isInitial = true;

function App() {
  const cartIsVisible = useSelector((state) => state.ui.cartIsVisible);
  const cart = useSelector((state) => state.cart);
  const notification = useSelector((state) => state.ui.notification);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCartData());
  }, [dispatch]);

  // side effect logic in component
  // We face one problem when using useEffect the way we currently do it: It will execute when our app starts.
  // It's a problem because this will send the initial (i.e. empty) cart to our backend and overwrite any data stored there.
  // You can’t make the useEffect callback itself async because React expects that function to either:
  // return nothing (void), or return a cleanup function.
  useEffect(() => {
    // const sendCartData = async () => {
    //   dispatch(
    //     showNotification({
    //       status: "pending",
    //       title: "Sending...",
    //       message: "Sending cart data!",
    //     })
    //   );
    //   // PUT, unlike POST, overrides data rather than adding it
    //   const response = await fetch(
    //     "https://redux-b0402-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json",
    //     { method: "PUT", body: JSON.stringify(cart) }
    //   );

    //   if (!response.ok) {
    //     throw new Error("Sending cart data failed");
    //   }

    //   // const responseData = await response.json();

    //   dispatch(
    //     showNotification({
    //       status: "success",
    //       title: "Success!",
    //       message: "Sent cart data successfully!",
    //     })
    //   );
    // };

    // only blocks cart data from being sent the first time this component executes
    if (isInitial) {
      isInitial = false;
      return;
    }

    // sendCartData().catch((error) => {
    //   dispatch(
    //     showNotification({
    //       status: "error",
    //       title: "Error!",
    //       message: "Sending cart data failed!",
    //     })
    //   );
    // });

    if (cart.changed) {
      dispatch(sendCartData(cart));
    }
  }, [cart, dispatch]); // react redux ensures that dispatch function will never change.
  // dispatch will never trigger this effect to run, only cart changes will, but we add dispatch for completeness sake

  return (
    <Fragment>
      {notification && (
        <Notification
          status={notification.status}
          title={notification.title}
          message={notification.message}
        />
      )}
      <Layout>
        {cartIsVisible && <Cart />}
        <Products />
      </Layout>
    </Fragment>
  );
}

export default App;
