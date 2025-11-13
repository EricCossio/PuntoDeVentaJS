import express from "express";
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';

//Importamos las rutas para los usuarios
import authRoutes from './routes/auth.routes.js';
//Importamos las rutas para productos
import productRoutes from './routes/products.routes.js';
//Importamos las rutas para ventas
import ventaRoutes from './routes/ventas.routes.js';

const app= express();
app.use(cors({
    credentials: true
}))
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());//Cookie en formto Json
//Recibir imagenes en el req.body
app.use(express.urlencoded({extended: true})); //Recibir imagenes

//Indicamos al servidor que utilice las rutas del obketo authRoutes
app.use('/api/', authRoutes);
app.use('/api/', productRoutes);
app.use('/api/', ventaRoutes);

export default app;