import Venta from '../models/ventas.models.js';

//Obtener todas las ventas del usuario
export const getVentas = async (req, res) => {
  try {
    const ventas = await Venta.find({ user: req.user.id });
    res.json(ventas);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: ['Error al obtener las ventas'] });
  }
};

//Crear una nueva venta
export const createVenta = async (req, res) => {
  try {
    const { total, productos, metodoPago } = req.body;

    const nuevaVenta = new Venta({
      total,
      productos,
      metodoPago,
      user: req.user.id
    });

    const savedVenta = await nuevaVenta.save();
    res.json(savedVenta);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: ['Error al registrar la venta'] });
  }
};


//Eliminar una venta por ID
export const deleteVenta = async (req, res) => {
  try {
    const venta = await Venta.findById(req.params.id);
    if (!venta)
      return res.status(404).json({ message: ['Venta no encontrada'] });

    const deleteVenta = await Venta.findByIdAndDelete(req.params.id);
    res.json(deleteVenta);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: ['Error al eliminar la venta'] });
  }
};


export const getAllVentas = async (req, res) => {
  try {
    const ventas = await Venta.find();
    res.json(ventas);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: ['Error al obtener todas las ventas'] });
  }
};
