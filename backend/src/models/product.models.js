import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        price:{
            type:Number,
            default:0.0,
            required:true
        },
        marca:{
            type:String,
            required:true
        },
        codigo:{
            type: String,
        },
        quantity:{
            type: Number,
            default:0,
            required:true
        },
        image:{
            type:String,
            required:true
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true
        }
    }
);

export default mongoose.model('Product',productSchema);
