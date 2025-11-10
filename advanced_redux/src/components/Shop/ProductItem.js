import { useDispatch} from "react-redux";
import Card from "../UI/Card";
import classes from "./ProductItem.module.css";
import { cartActions } from "../../store/cart-slice";


const ProductItem = (props) => {
  const dispatch = useDispatch();
  // const cart = useSelector((state) => state.cart);
  const { id, title, price, description } = props;

  // prefer reducers and avoid action creators/components when you have synchronous, side-effect free code, e.g data transformations
  // prefer action creators/components and never use reducers when you have async code or code with side effects
  // const addToCartHandler = () => {
  //   // this is suboptimal code because we are performing data transformation inside component and not reducer
  //   const newTotalQuantity = cart.totalQuantity + 1;

  //   const updatedItems = cart.items.slice(); // create copy via slice to avoid mutating original state
  //   const existingItem = updatedItems.find((item) => item.id === id);
  //   if (existingItem) {
  //     const updatedItem = { ...existingItem }; // new object + copy existing properties to avoid state mutation
  //     updatedItem.quantity++;
  //     updatedItem.totalPrice = updatedItem.totalPrice + price;
  //     const existingItemIndex = updatedItems.findIndex(
  //       (item) => item.id === id
  //     );
  //     updatedItems[existingItemIndex] = updatedItem;
  //   } else {
  //     updatedItems.push({
  //       id: id,
  //       price: price,
  //       quantity: 1,
  //       totalPrice: price,
  //       name: title,
  //     });
  //   }

  //   const newCart = {
  //     totalQuantity: newTotalQuantity,
  //     items: updatedItems,
  //   };

  //   dispatch(cartActions.replaceCart(newCart));

  //   // and then send Http request
  //   // fetch('firebase-url', { method: 'POST', body: JSON.stringify(newCart) })

  //   // dispatch(
  //   //   cartActions.addItemToCart({
  //   //     id,
  //   //     title,
  //   //     price,
  //   //   })
  //   // );
  // };

  const addToCartHandler = () => {
    dispatch(
      cartActions.addItemToCart({
        id,
        title,
        price,
      })
    );
  };

  return (
    <li className={classes.item}>
      <Card>
        <header>
          <h3>{title}</h3>
          <div className={classes.price}>${price.toFixed(2)}</div>
        </header>
        <p>{description}</p>
        <div className={classes.actions}>
          <button onClick={addToCartHandler}>Add to Cart</button>
        </div>
      </Card>
    </li>
  );
};

export default ProductItem;
