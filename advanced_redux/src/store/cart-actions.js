import { showNotification } from "./ui-slice";
import { cartActions } from "./cart-slice";

// a thunk is a custom action creator function that delays an action until later, used to keep components lean
// we could write an action creator as a thunk so that it does not immediately create the action object,
// but instead returns another function which eventually returns the action object
// so that we can run some other code before we then dispatch the actual action object that we did want to create
// redux (when using redux toolkit) does not only accept action objects with type and payload property, instead
// it also accepts action creators that return functions
// when it sees that you're dispatching an action that is a function instead of an action object, redux will execute that function
// we want action creators that can perform side effects and dispatch other actions which can reach reducers as a flow of side effects
export const sendCartData = (cart) => {
  return async (dispatch) => {
    dispatch(
      showNotification({
        status: "pending",
        title: "Sending...",
        message: "Sending cart data!",
      })
    );

    const sendRequest = async () => {
      // PUT, unlike POST, overrides data rather than adding it
      const response = await fetch(
        "https://redux-b0402-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json",
        { method: "PUT", body: JSON.stringify({items: cart.items, totalQuantity: cart.totalQuantity}) }
      );

      if (!response.ok) {
        throw new Error("Sending cart data failed");
      }
    };

    try {
      await sendRequest();
      dispatch(
        showNotification({
          status: "success",
          title: "Success!",
          message: "Sent cart data successfully!",
        })
      );
    } catch (error) {
      dispatch(
        showNotification({
          status: "error",
          title: "Error!",
          message: "Sending cart data failed!",
        })
      );
    }
  };
};

export const fetchCartData = () => {
  return async (dispatch) => {
    const fetchData = async () => {
      // GET request is the default, we dont need to add a configuration object as a second param to fetch
      const response = await fetch(
        "https://redux-b0402-default-rtdb.asia-southeast1.firebasedatabase.app/cart.json"
      );

      if (!response.ok) {
        throw new Error("Could not fetch cart data!");
      }

      const data = await response.json();
      return data;
    };

    try {
      const cartData = await fetchData();
      dispatch(cartActions.replaceCart({
        items: cartData.items || [],
        ...cartData
      }));
    } catch (error) {
      dispatch(
        showNotification({
          status: "error",
          title: "Error!",
          message: "Fetching cart data failed!",
        })
      );
    }
  };
};
