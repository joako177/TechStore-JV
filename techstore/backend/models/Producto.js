const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  imagen: { type: String, required: true },
  valoracion: { type: Number, required: true },
  categoria: { type: String, required: true }
});

module.exports = mongoose.model('Producto', productoSchema);
