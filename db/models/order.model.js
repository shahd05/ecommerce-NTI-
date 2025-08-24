import { model, Schema } from "mongoose";
import mongoose from "mongoose";


const orderItemSchema = new Schema({
productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
quantity: { type: Number,  min: 1 },
priceAtOrder: { type: Number,  min: 0 }
});


const orderSchema = new Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: "User"},
items: [orderItemSchema],
totalPrice: { type: Number, min: 0 },
status: { type: String, enum: ["pending", "accepted", "cancelled"], default: "pending" }
}, { timestamps: true });


export const Order = mongoose.model("Order", orderSchema);