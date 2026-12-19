function Cart({ cartCount }) {
  return (
    <main style={{ padding: '24px' }}>
      <h1>Shopping Cart</h1>
      <p>
        {cartCount === 0
          ? 'Your cart is currently empty.'
          : `You have ${cartCount} item(s) in your cart.`}
      </p>
    </main>
  );
}

export default Cart;
