import { products } from '../data/products.js';

function Home({ onAddToCart }) {
  return (
    <main style={{ paddingBottom: '32px' }}>
      {/* Simple Hero Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #232f3e 0%, #37475a 100%)',
          color: 'white',
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>
          Welcome to Amazon.in Clone
        </h1>
        <p style={{ color: '#ddd', fontSize: '15px' }}>
          Great deals on Electronics, Mobiles, Fresh groceries &amp; more.
        </p>
      </div>

      {/* Product Grid */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '24px auto',
          padding: '0 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {products.map((product) => (
          <div
        key={product.id}
        style={{
          backgroundColor: '#fef9e7', // Faded yellow
          padding: '16px',
          borderRadius: '4px',
          border: '1px solid #f0e6c0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '12px',
        }}
>

            <div>
              <p style={{ fontSize: '12px', color: '#565959' }}>{product.category}</p>
              <h3 style={{ fontSize: '15px', margin: '6px 0' }}>{product.title}</h3>
              <p style={{ fontWeight: 'bold', fontSize: '18px' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </p>
            </div>
            <button
              onClick={onAddToCart}
              style={{
                padding: '8px 12px',
                backgroundColor: '#ffd814',
                border: '1px solid #fcd200',
                borderRadius: '20px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Home;
