import { Router } from "express";
import { verifyToken } from "../../middleware/verifyToken.js";
import { verifyAdmin } from "../../middleware/verifyAdmin.js";
import { createOrder, myOrders, allOrders, updateOrderStatus,deleteOrder } from "./order.controller.js";

export const orderRoutes = Router();

orderRoutes.post("/orders/create", verifyToken, createOrder);
orderRoutes.get("/orders/me",  verifyToken, myOrders); 


orderRoutes.get("/orders/all",  verifyToken, verifyAdmin , allOrders);

orderRoutes.put("/orders/:id",  verifyToken, verifyAdmin , updateOrderStatus); 

orderRoutes.delete("/orders/:id",  verifyToken , verifyAdmin , deleteOrder); 

