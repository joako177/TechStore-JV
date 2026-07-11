function Cart({ count }) {
  return (
    <div className="cart-container">
      <button className="cart-btn">
        🛒
        {count > 0 && <span className="cart-badge">{count}</span>}
      </button>
      
      <style>{`
        .cart-container {
          position: relative;
        }
        .cart-btn {
          font-size: 1.5rem;
          padding: 0.5rem;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }
        .cart-btn:hover {
          transform: scale(1.1);
        }
        .cart-badge {
          position: absolute;
          top: 0;
          right: 0;
          background-color: #ef4444;
          color: white;
          font-size: 0.75rem;
          font-weight: bold;
          border-radius: 50%;
          min-width: 1.25rem;
          height: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-card);
        }
      `}</style>
    </div>
  );
}

export default Cart;
