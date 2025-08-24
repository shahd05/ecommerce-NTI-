import { model, Schema } from "mongoose";
import mongoose from "mongoose";


const cartItemSchema = new Schema({
productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product"},
quantity: { type: Number, default: 1, min: 1 }
}); 

const cartSchema = new Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true},
items: [cartItemSchema]
}, { timestamps: true });


export const Cart = model("Cart", cartSchema);