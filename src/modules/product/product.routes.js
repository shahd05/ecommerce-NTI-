import { Router } from "express";
import express from "express";
import { listProducts, getProduct, createProduct, updateProduct, deleteProduct } from "./product.controller.js";
import { verifyToken } from "../../middleware/verifyToken.js";
import { verifyAdmin } from "../../middleware/verifyAdmin.js";

export const productRoutes = Router();

productRoutes.use(express.json());

productRoutes.get("/products", listProducts);


productRoutes.get("/products/:id", getProduct);

productRoutes.post("/products", verifyToken, verifyAdmin, createProduct);


productRoutes.put("/products/:id", verifyToken, verifyAdmin, updateProduct);


productRoutes.delete("/products/:id", verifyToken, verifyAdmin, deleteProduct);
