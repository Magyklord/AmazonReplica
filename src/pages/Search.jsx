import { useSearchParams } from 'react-router';
import { products } from '../data/products.js';

function Search({ onAddToCart }) {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const results = products.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main style={{ padding: '24px' }}>
      <h1>Search results for "{query}"</h1>
      <p style={{ margin: '8px 0 20px', color: '#565959' }}>
        {results.length} result(s) found
      </p>

      {results.length === 0 ? (
        <p>No products matched your search. Try "laptop", "mobiles", or "fresh".</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
          {results.map((product) => (
            <div
              key={product.id}
              style={{
                backgroundColor: 'white',
                padding: '16px',
                borderRadius: '4px',
                border: '1px solid #ddd',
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
      )}
    </main>
  );
}

export default Search;
