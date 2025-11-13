import Product from '../models/product.models.js';
import {v2 as cloudinary} from 'cloudinary';

//Función para obtener todos los productos
export const getProducts = async (req,res)=>{
    try {
        const products=await Product.find({user:req.user.id});
        res.json(products);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al obtener los productos']});
    }
};

//Función para crear productos
export const createProductos = async(req,res)=>{
    try {
        const {name,price,quantity}=req.body;
        const newProduct=new Product({
            name,
            price,
            marca,
            quantity,
            image:req.urlImage,
            user:req.user.id
        });
        const savedProduct = await newProduct.save();

        res.json(savedProduct);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al crear producto']});
    }
};

//Función para obtener un solo producto por ID
export const getProduct = async (req,res)=>{
    try {
        const product=await Product.findById(req.params.id);
        if(!product) //No se encontro el producto
            return res.status(404).json({message:['Producto no encontrado']});
        res.json(product);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al obtener producto por ID']});
    }
};

//Función para eliminar producto
export const deleteProductos = async(req,res)=>{
    try {
        const product=await Product.findById(req.params.id);
        if(!product) //No se encontro el producto
            return res.status(404).json({message:['Producto no encontrado']});
        const imageUrl=product.image;
        
        //Dividimos por / la url y nos quedamos el ultimo elemento.
        const urlArray=imageUrl.split('/');
        //Imagen contendrá el id de la imagen cloudinary
        const image=urlArray[urlArray.length -1];
        //Dividimos el nombre
        const imageName=image.split('.')[0];

        //Eliminamos la imagen
        const result = await cloudinary.uploader.destroy(imageName);
        if(result.result==='ok'){
            const deleteProducto = await Product.findByIdAndDelete(req.params.id);
            if(!deleteProducto)
                return res.status(404).json({message:['Producto no encontrado']})
            return res.json(deleteProducto);
        }else{
            return res.status(500).json({message:['Error al eliminar un producto por id']})
        }
        //res.json(product);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al eliminar producto']});
    }
};

//Función para actualizar productos sin la imagen
export const updateProductosWithoutImage = async(req,res)=>{
    try {
        const product=await Product.findById(req.params.id,req.body);
        if(!product) //No se encontro el producto
            return res.status(404).json({message:['Producto no encontrado']});
        const dataProducto =({
            name: req.body.name,
            price: req.body.price,
            marca:req.body.marca,
            quantity: req.body.quantity,
            image: req.body.image,
            user: req.user.id
        });    
        const updateProducto = await Product.findByIdAndUpdate(req.params.id,dataProducto);
        res.json(updateProducto);

    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al actualizar producto']});
    }
};

//Función para actualizar productos con la imagen
export const updateProductosWithImage = async(req,res)=>{
    try {
        const product=await Product.findById(req.params.id);
        if(!product) //No se encontro el producto
            return res.status(404).json({message:['Producto no encontrado']});
            if(!req.file)
                return res.status(500).json({message:['Error al actualizar. No se encontró la imagen']});   

        const imageUrl = product.image;
        const urlArray = imageUrl.split('/');
        const image = urlArray[ urlArray.length -1];
        const imageName = image.split('.')[0];

        //Eliminamos la imagen de cludinary
        const result = await cloudinary.uploader.destroy(imageName);
        if(!result.result ==='ok'){
            return res.status(500).json({message: ['Error al eliminar la imafen del prodcuto']})
        }//Fin del else

        const dataProduct = ({
            name: req.body.name,
            price: req.body.price,
            marca:req.body.marca,
            quantity: req.body.quantity,
            image: req.urlImage,
            user: req.user.id
        });

        const updateProduct = await Product.findByIdAndUpdate(req.params.id, dataProduct, {new: true});
        res.json(updateProduct);
        

    } catch (error) {
        console.log(error);
        res.status(500).json({message:['Error al actualizar un producto']})
    }
};//Fin de updateProduct

export const getAllProducts = async (req,res)=>{
    try{
        const products=await Product.find( );
        res.json(products);
    }catch{
        console.log(erro);
        res.status(500).json({message:['Error al obtener todos los productos']});
    }
};//Fin de getAllProducts