function ProductCard({ producto, onAgregar }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={producto.imagen} alt={producto.nombre} loading="lazy" />
        <span className="category-badge">{producto.categoria}</span>
      </div>
      <div className="product-info">
        <h4 className="product-title">{producto.nombre}</h4>
        <div className="product-rating">
          {'★'.repeat(producto.valoracion)}{'☆'.repeat(5 - producto.valoracion)}
        </div>
        <p className="product-price">
          ${producto.precio.toLocaleString('es-CL')}
        </p>
        <button className="btn-add" onClick={() => onAgregar(producto)}>
          Agregar al carrito
        </button>
      </div>

      <style>{`
        .product-card {
          background: var(--bg-card);
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          overflow: hidden;
          transition: var(--transition);
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        .product-image {
          position: relative;
          height: 200px;
          overflow: hidden;
          background: #f1f5f9;
        }
        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s;
        }
        .product-card:hover .product-image img {
          transform: scale(1.05);
        }
        .category-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(37, 99, 235, 0.9);
          color: white;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
        }
        .product-info {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .product-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 0.5rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-rating {
          color: #fbbf24;
          font-size: 0.8rem;
          margin-bottom: 0.5rem;
        }
        .product-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 1rem;
          margin-top: auto;
        }
        .btn-add {
          width: 100%;
          background-color: var(--bg-color);
          color: var(--primary);
          border: 1px solid var(--primary);
          padding: 0.5rem;
          border-radius: var(--radius);
          font-weight: 600;
          transition: var(--transition);
        }
        .btn-add:hover {
          background-color: var(--primary);
          color: white;
        }
      `}</style>
    </div>
  );
}

export default ProductCard;
