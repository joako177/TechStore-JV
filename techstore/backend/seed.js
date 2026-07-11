const mongoose = require('mongoose');
const Producto = require('./models/Producto');
const productosData = require('../src/data/productos.json');

const MONGODB_URI = 'mongodb://127.0.0.1:27017/techstore';

async function seedDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB para poblar datos');

    // Limpiar la colección antes de insertar
    await Producto.deleteMany({});
    console.log('🗑️ Colección de productos limpiada');

    // Insertar datos
    await Producto.insertMany(productosData);
    console.log('🌱 Base de datos poblada con éxito con los productos');

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error poblando la base de datos:', error);
    process.exit(1);
  }
}

seedDB();
