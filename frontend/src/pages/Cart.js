import { Fragment, useState } from "react";
import { toast } from "react-toastify";

export default function Cart({ cartItems, setCartItems }) {
  const [complete, setComplete] = useState(false);

  // ✅ Increase quantity
  function increaseQty(item) {
    if (item.product.stock === item.qty) {
      toast.warning("Maximum stock reached");
      return;
    }

    const updatedItems = cartItems.map((i) =>
      i.product._id === item.product._id
        ? { ...i, qty: i.qty + 1 }
        : i
    );
    setCartItems(updatedItems);
  }

  // ✅ Decrease quantity
  function decreaseQty(item) {
    if (item.qty <= 1) return;

    const updatedItems = cartItems.map((i) =>
      i.product._id === item.product._id
        ? { ...i, qty: i.qty - 1 }
        : i
    );
    setCartItems(updatedItems);
  }

  // ✅ Remove item
  function removeCartItem(item) {
    const updatedItems = cartItems.filter(
      (i) => i.product._id !== item.product._id
    );
    setCartItems(updatedItems);
    toast.info("Item removed from cart");
  }

  // ✅ Calculate total price
  const total = cartItems
    .reduce((acc, item) => acc + item.product.price * item.qty, 0)
    .toFixed(2);

  // ✅ Mark order complete (actually used now)
  const handleCheckout = () => {
    setComplete(true);
    toast.success("Order placed successfully!");
  };

  return (
    <Fragment>
      <div className="container mt-5">
        <h2 className="text-center mb-4">Your Cart</h2>

        {cartItems.length === 0 ? (
          <h5 className="text-center">Your cart is empty</h5>
        ) : (
          <div className="row">
            <div className="col-md-8">
              {cartItems.map((item, index) => (
                <div key={index} className="card mb-3 p-3">
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3">
                      <img
                        src={
                          item.product.images &&
                          item.product.images[0] &&
                          item.product.images[0].image
                            ? item.product.images[0].image
                            : "/images/products/default.jpg"
                        }
                        alt={item.product.name}
                        className="img-fluid rounded"
                      />
                    </div>
                    <div className="col-md-9">
                      <div className="card-body">
                        <h5>{item.product.name}</h5>
                        <p>${item.product.price}</p>

                        <div className="d-flex align-items-center">
                          <button
                            className="btn btn-secondary btn-sm me-2"
                            onClick={() => decreaseQty(item)}
                          >
                            -
                          </button>
                          <span>{item.qty}</span>
                          <button
                            className="btn btn-secondary btn-sm ms-2"
                            onClick={() => increaseQty(item)}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="btn btn-danger btn-sm mt-3"
                          onClick={() => removeCartItem(item)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-md-4">
              <div className="card p-3">
                <h4>Order Summary</h4>
                <p>Total Items: {cartItems.length}</p>
                <h5>Total: ${total}</h5>

                <button
                  className="btn btn-success mt-3 w-100"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>

                {complete && (
                  <p className="text-success mt-3 text-center">
                    ✅ Order completed successfully!
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Fragment>
  );
}
