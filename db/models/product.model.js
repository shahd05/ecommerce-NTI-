import mongoose from "mongoose";
import { model, Schema } from "mongoose";



const productSchema = new Schema({
  name: String,
  price: { type: Number, min: 0 },
  stock: { type: Number, default: 0, min: 0 },
  description: String ,
  image: String , 
  createdBy: {
    type: mongoose.Types.ObjectId,
    ref: "User", 
  }
}, { timestamps: true,
     versionKey:false
 });

export const Product = model("Product", productSchema);