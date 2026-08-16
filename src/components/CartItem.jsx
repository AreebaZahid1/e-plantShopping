import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/CartSlice";

import { Link } from "react-router-dom";

function CartItem() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state) => state.cart.items
  );

  const total = items.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const itemCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const checkout = () => {
    alert("Coming Soon!");
  };

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-icon">🛒</div>

        <h1>Your Cart is Empty</h1>

        <p>
          Add some beautiful plants to your cart.
        </p>

        <Link
          to="/plants"
          className="continue-button"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-title">
        <span>YOUR SHOPPING CART</span>

        <h1>Shopping Cart</h1>

        <p>
          {itemCount}{" "}
          {itemCount === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <div
              className="cart-card"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/300x300/e8f5e9/2e7d32?text=Plant";
                }}
              />

              <div className="cart-info">
                <h2>{item.name}</h2>

                <p>
                  Unit Price: $
                  {item.price.toFixed(2)}
                </p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQuantity(item.id)
                      )
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQuantity(item.id)
                      )
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="cart-right">
                <strong>
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </strong>

                <button
                  className="delete-button"
                  onClick={() =>
                    dispatch(
                      removeFromCart(item.id)
                    )
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div>
            <span>Items</span>
            <span>{itemCount}</span>
          </div>

          <div>
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <hr />

          <div className="total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <button
            className="checkout-button"
            onClick={checkout}
          >
            Checkout
          </button>

          <Link
            to="/plants"
            className="continue-button"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default CartItem;