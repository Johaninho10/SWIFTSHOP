import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import { getPaymentStatus } from "../controllers/payment.controller.js";

const paymentRouter = Router();

paymentRouter.get("/:reference", authMiddleware, getPaymentStatus);

export default paymentRouter;
