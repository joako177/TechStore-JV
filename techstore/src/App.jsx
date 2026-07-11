import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Footer from './components/Footer';

function App() {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState('');

  // Cargar productos desde el backend Express
  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error('Error fetching productos:', err));
  }, []);

  // Manejador para añadir al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  // Manejador del buscador
  const handleSearch = (termino) => {
    setBusqueda(termino);
  };

  // Filtrar productos
  const productosFiltrados = productos.filter(producto => 
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="app">
      <Header carritoCount={carrito.length} onSearch={handleSearch} />
      <Navbar />
      <Banner />
      
      <div className="container main-content">
        <aside>
          <Sidebar />
        </aside>
        <main>
          <ProductList 
            productos={productosFiltrados} 
            onAgregarCarrito={agregarAlCarrito} 
          />
        </main>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;
