import ProductCard from './ProductCard';

function ProductList({ productos, onAgregarCarrito }) {
  if (productos.length === 0) {
    return (
      <div className="empty-state">
        <p>No se encontraron productos con esa búsqueda.</p>
        <style>{`
          .empty-state {
            padding: 3rem;
            text-align: center;
            color: var(--text-muted);
            background: var(--bg-card);
            border-radius: var(--radius);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div>
      <h2 className="section-title">Productos Destacados</h2>
      <div className="product-grid">
        {productos.map(producto => (
          <ProductCard 
            key={producto.id} 
            producto={producto} 
            onAgregar={onAgregarCarrito} 
          />
        ))}
      </div>

      <style>{`
        .section-title {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
          color: var(--text-main);
        }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1.5rem;
        }
      `}</style>
    </div>
  );
}

export default ProductList;
