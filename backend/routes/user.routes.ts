import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  getCart,
  getOrders,
  getUser,
  getWishList,
  updateInformations,
  updatePassword,
} from "../controllers/user.controller.js";

const userRouter = Router();

// Endpoints
userRouter.get("/wishlist", authMiddleware, getWishList);
userRouter.get("/cart", getCart);
userRouter.get("/orders", authMiddleware, getOrders);
userRouter.get("/", authMiddleware, getUser);
userRouter.patch("/", authMiddleware, updateInformations);
userRouter.patch("/password", authMiddleware, updatePassword)

export default userRouter;
