export default function Product({ title, price, inStock, rating }) {
  return (
    <div className="product-card">
      <h2>{title}</h2>
      <p>Price: ${price.toFixed(2)}</p>
      
      {/* Conditional Styling for Stock */}
      <p style={{ color: inStock ? 'green' : 'red' }}>
        {inStock ? 'In Stock' : 'Out of Stock'}
      </p>

      {/* Rendering Stars based on rating number */}
      <p>Rating: {'⭐'.repeat(rating)}</p>
    </div>
  );
}