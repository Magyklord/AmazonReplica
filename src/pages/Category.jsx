import { products } from '../data/products.js';

function Category({ category, onAddToCart }) {
  const filtered = products.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
      <h1>{category}</h1>
      <p style={{ margin: '8px 0 20px', color: '#565959' }}>
        {filtered.length} product(s) available
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {filtered.map((product) => (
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

export default Category;
