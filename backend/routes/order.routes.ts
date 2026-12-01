import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  createOrder,
} from "../controllers/order.controller.js";

const orderRouter = Router();

orderRouter.post("/checkout", authMiddleware, createOrder);

export default orderRouter;
