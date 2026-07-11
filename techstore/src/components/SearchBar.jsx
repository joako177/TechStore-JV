import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [termino, setTermino] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setTermino(value);
    onSearch(value); // Llamar a la función del padre en tiempo real
  };

  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder="Buscar productos..." 
        value={termino}
        onChange={handleChange}
      />
      <button className="search-btn">
        🔍
      </button>

      <style>{`
        .search-bar {
          display: flex;
          align-items: center;
          background: var(--bg-color);
          border: 1px solid var(--border-color);
          border-radius: var(--radius);
          padding: 0.5rem 1rem;
          transition: var(--transition);
        }
        .search-bar:focus-within {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .search-bar input {
          border: none;
          background: transparent;
          outline: none;
          width: 100%;
          font-size: 0.95rem;
        }
        .search-btn {
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

export default SearchBar;
