import { Router } from 'express';
import { authRequired } from '../middleware/validateToken.js';
import { isAdmin } from '../middleware/isAdmin.js';
import {
  getVentas,
  createVenta,
  deleteVenta,
  getAllVentas
} from '../controllers/ventas.controller.js';
import { ventaSchema } from '../schemas/ventas.schema.js';
import { validateSchema } from '../middleware/validateSchema.js';
import multer from "multer";

const upload = multer();
const router = Router();

//Obtener todas las ventas del usuario autenticado
router.get('/ventas', authRequired, isAdmin, getVentas);

//Crear una nueva venta
router.post(
  '/ventas',
  authRequired,
  isAdmin,
  upload.none(),
  validateSchema(ventaSchema),
  createVenta
);

//Eliminar una venta por ID
router.delete('/ventas/:id', authRequired, isAdmin, deleteVenta);

//Obtener todas las ventas
router.get('/ventas/getallventas', authRequired, isAdmin, getAllVentas);

export default router;
