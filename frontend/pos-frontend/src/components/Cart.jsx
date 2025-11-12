import React from "react";

const Cart = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h3>Cart</h3>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} x {item.quantity} = Ksh {item.price * item.quantity}
          </li>
        ))}
      </ul>
      <h4>Total: Ksh {total}</h4>
    </div>
  );
};

export default Cart;
