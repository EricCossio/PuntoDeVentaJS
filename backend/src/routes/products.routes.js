import {Router} from 'express';
import {authRequired} from '../middleware/validateToken.js';
import { getProducts, getProduct,createProductos,deleteProductos, updateProductosWithoutImage, updateProductosWithImage,getAllProducts } from '../controllers/products.controller.js';
import { productSchema,productUpdateSchema } from '../schemas/product.schema.js';
import { validateSchema } from '../middleware/validateSchema.js';
import { uploadToCloudinary } from '../middleware/uploadImage.js';
import { isAdmin } from '../middleware/isAdmin.js';
import multer from "multer";
const upload = multer();

const router= Router();

//Ruta para obtener los productos
router.get('/products', authRequired, isAdmin, getProducts);

//Ruta para crear un producto
router.post('/products', authRequired, isAdmin, uploadToCloudinary,
                        validateSchema(productSchema),createProductos);

//Ruta para obtener un producto por id
router.get('/products/:id', authRequired, isAdmin, getProduct);

//Ruta para eliminar un producto
router.delete('/products/:id', authRequired, isAdmin, deleteProductos);

//Ruta para actualizar un producto sin actualizar la imagen
router.put('/products/:id', authRequired, isAdmin,upload.none(),
                            validateSchema(productUpdateSchema) ,updateProductosWithoutImage);

//Ruta para actualizar un producto CAMBIANDO la imagen
router.put('/products/updateWithImage/:id', authRequired, isAdmin, uploadToCloudinary,
                                        validateSchema(productSchema), updateProductosWithImage);

//Ruta para obtener todos los productos para la compra
router.get('/products/getallproducts', getAllProducts);

export default router;