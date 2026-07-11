function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <ul className="nav-links">
          <li><a href="#">INICIO</a></li>
          <li><a href="#">PRODUCTOS</a></li>
          <li><a href="#">OFERTAS</a></li>
          <li><a href="#">NOSOTROS</a></li>
          <li><a href="#">CONTACTO</a></li>
        </ul>
      </div>

      <style>{`
        .navbar {
          background-color: var(--secondary);
          color: white;
          padding: 0.5rem 0;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
        }
        .nav-links a {
          font-size: 0.85rem;
          font-weight: 600;
          padding: 0.5rem;
          transition: var(--transition);
          white-space: nowrap;
        }
        .nav-links a:hover {
          color: #60a5fa;
        }
      `}</style>
    </nav>
  );
}

export default Navbar;
