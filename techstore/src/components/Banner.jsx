function Banner() {
  return (
    <div className="banner">
      <div className="container banner-content">
        <div className="banner-text animate-fade-in">
          <h1>La tecnología que lleva tu mundo al siguiente nivel</h1>
          <p>Descubre los mejores productos en tecnología con las mejores ofertas.</p>
          <button className="btn-primary">VER OFERTAS &gt;</button>
        </div>
      </div>

      <style>{`
        .banner {
          background: linear-gradient(90deg, #1e3a8a 0%, #1e1b4b 100%);
          color: white;
          padding: 4rem 0;
          position: relative;
          overflow: hidden;
        }
        .banner::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 50%;
          background: url('https://images.unsplash.com/photo-1542393545-10f5cde2c810?q=80&w=1000') no-repeat center center;
          background-size: cover;
          opacity: 0.5;
          mask-image: linear-gradient(to right, transparent, black);
          -webkit-mask-image: linear-gradient(to right, transparent, black);
        }
        .banner-content {
          position: relative;
          z-index: 10;
        }
        .banner-text {
          max-width: 500px;
        }
        .banner h1 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          line-height: 1.2;
        }
        .banner p {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          color: #bfdbfe;
        }
        .btn-primary {
          background-color: #3b82f6;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius);
          font-weight: 600;
          font-size: 0.9rem;
          transition: var(--transition);
        }
        .btn-primary:hover {
          background-color: #2563eb;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
        }
      `}</style>
    </div>
  );
}

export default Banner;
