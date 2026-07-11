function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h3>TechStore Chile</h3>
          <ul>
            <li>✓ Dirección: Av. Providencia 1234, Santiago</li>
            <li>✓ Correo: contacto@techstore.cl</li>
            <li>✓ Teléfono: +56 9 1234 5678</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Condiciones</h3>
          <ul>
            <li>Hasta 12 cuotas sin interés</li>
            <li>Despachos a todo Chile</li>
            <li>Cambios y devoluciones fáciles</li>
            <li>Calidad garantizada</li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Redes Sociales</h3>
          <ul className="social-links">
            <li><a href="#">📘 Facebook</a></li>
            <li><a href="#">📸 Instagram</a></li>
            <li><a href="#">🐦 Twitter</a></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TechStore Chile. Derechos Reservados.</p>
      </div>

      <style>{`
        .footer {
          background-color: var(--secondary);
          color: #f8fafc;
          padding-top: 3rem;
          margin-top: 4rem;
        }
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        .footer-section h3 {
          font-size: 1.1rem;
          margin-bottom: 1rem;
          color: #60a5fa;
        }
        .footer-section ul {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-section li, .footer-section a {
          color: #cbd5e1;
          font-size: 0.9rem;
          transition: var(--transition);
        }
        .footer-section a:hover {
          color: white;
        }
        .footer-bottom {
          text-align: center;
          padding: 1.5rem;
          background-color: #0f172a;
          color: #94a3b8;
          font-size: 0.85rem;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
