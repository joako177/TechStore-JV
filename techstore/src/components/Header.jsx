import SearchBar from './SearchBar';
import Cart from './Cart';

function Header({ carritoCount, onSearch }) {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <h2>TechStore</h2>
        </div>
        <div className="search-container">
          <SearchBar onSearch={onSearch} />
        </div>
        <div className="header-actions">
          <button className="btn-text">Iniciar Sesión</button>
          <button className="btn-text">Registrarse</button>
          <Cart count={carritoCount} />
        </div>
      </div>
      <style>{`
        .header {
          background-color: var(--bg-card);
          padding: 1rem 0;
          box-shadow: var(--shadow);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .logo h2 {
          color: var(--primary);
          font-weight: 700;
          margin: 0;
        }
        .search-container {
          flex: 1;
          min-width: 200px;
          max-width: 500px;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .btn-text {
          color: var(--text-main);
          font-weight: 500;
          padding: 0.5rem;
          transition: var(--transition);
        }
        .btn-text:hover {
          color: var(--primary);
        }
      `}</style>
    </header>
  );
}

export default Header;
