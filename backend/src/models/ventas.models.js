import mongoose from 'mongoose';

// Subesquema para productos vendidos
const productoVendidoSchema = new mongoose.Schema({
  productoId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'productos.refModel' // Referencia dinámica
  },
  refModel: {
    type: String,
    required: true,
    enum: ['Product'] // Ajustado al modelo que tú usas
  },
  nombre: {
    type: String,
    required: true
  },
  marca: {
    type: String,
    required: function () {
      return this.refModel === 'Product';
    }
  },
  precio: {
    type: Number,
    required: true
  },
  cantidad: {
    type: Number,
    required: true,
    min: 1
  }
});

// Esquema principal para las ventas
const ventaSchema = new mongoose.Schema({
  fecha: {
    type: Date,
    default: () => {
      const ahora = new Date();
      // Ajusta la zona horaria a México (corrige desfase UTC)
      return new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000);
    },
  },
  hora: {
    type: String,
    default: () => {
      return new Date().toLocaleTimeString('es-MX', {
        hour12: false,
        timeZone: 'America/Mexico_City'
      });
    }
  },
  total: {
    type: Number,
    required: true
  },
  productos: {
    type: [productoVendidoSchema],
    required: true
  },
  metodoPago: {
    type: String,
    required: true,
    enum: ["Efectivo", "Transferencia"]
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
});

export default mongoose.model('Venta', ventaSchema);
