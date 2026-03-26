import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export default function CartPage() {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: 20 }}>
      <h1>Cart Page</h1>
      <p>Items in cart: {cart.length}</p>
    </div>
  );
}
