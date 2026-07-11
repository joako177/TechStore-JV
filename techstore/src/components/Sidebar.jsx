function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Beneficios TechStore</h3>
      <ul className="benefits-list">
        <li>
          <span className="icon">🚚</span>
          <div>
            <h4>Envíos rápidos</h4>
            <p>A todo Chile</p>
          </div>
        </li>
        <li>
          <span className="icon">🔒</span>
          <div>
            <h4>Pago seguro</h4>
            <p>100% garantizado</p>
          </div>
        </li>
        <li>
          <span className="icon">🛡️</span>
          <div>
            <h4>Garantía</h4>
            <p>Extendida</p>
          </div>
        </li>
        <li>
          <span className="icon">🎧</span>
          <div>
            <h4>Soporte</h4>
            <p>24/7</p>
          </div>
        </li>
      </ul>

      <style>{`
        .sidebar {
          background-color: var(--bg-card);
          padding: 1.5rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow);
          height: fit-content;
          position: sticky;
          top: 100px;
        }
        .sidebar h3 {
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          color: var(--text-main);
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 0.5rem;
        }
        .benefits-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .benefits-list li {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .icon {
          font-size: 1.5rem;
          background: #eff6ff;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }
        .benefits-list h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-main);
        }
        .benefits-list p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

export default Sidebar;
