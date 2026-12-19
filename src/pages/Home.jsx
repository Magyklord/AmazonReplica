function Home({ onAddToCart }) {
  return (
    <main style={{ padding: '24px' }}>
      <h1>Welcome to Amazon Clone</h1>
      <p style={{ margin: '12px 0' }}>Featured products and banners will go here.</p>
      <button
        onClick={onAddToCart}
        style={{
          padding: '8px 16px',
          backgroundColor: '#ffd814',
          border: '1px solid #fcd200',
          borderRadius: '20px',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        Add Sample Item to Cart
      </button>
    </main>
  );
}

export default Home;
