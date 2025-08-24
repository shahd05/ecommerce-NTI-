import { Router } from "express";
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from "./cart.controller.js";
import { verifyToken } from "../../middleware/verifyToken.js";

export const cartRoutes = Router();

cartRoutes.get("/cart", verifyToken, getCart);

cartRoutes.post("/cart/add", verifyToken, addToCart);

cartRoutes.put("/cart/update", verifyToken, updateCartItem);

cartRoutes.delete("/cart/remove", verifyToken, removeFromCart);

cartRoutes.delete("/cart/clear", verifyToken, clearCart);
