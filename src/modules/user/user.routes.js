import { Router } from "express";
import { verifyAccount, deleteUser, getAllUsers, updateUser, register, login , changeRole} from "./user.controller.js";
import express from 'express'
import { checkEmail } from "../../middleware/checkEmail.js";
import { verifyToken } from "../../middleware/verifyToken.js";
import { verifyAdmin } from "../../middleware/verifyAdmin.js";



export const userRoutes = Router()

userRoutes.use(express.json())


userRoutes.get('/user', verifyToken, verifyAdmin, getAllUsers)

userRoutes.put('/user/:id', verifyAdmin , updateUser)

userRoutes.post('/user', checkEmail ,register)

userRoutes.post('/user/login', login)

userRoutes.delete('/user/:id', verifyAdmin, deleteUser)


userRoutes.get('/user/verify/:token', verifyAccount)

userRoutes.put("/user/:email/role", verifyToken, verifyAdmin, changeRole);