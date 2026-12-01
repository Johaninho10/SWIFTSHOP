import { Router } from "express";
import {
  addToCart,
  clearCart,
  updateCart,
} from "../controllers/cart.controller.js";

const cartRouter = Router();

cartRouter.post("/add-to-cart", addToCart);
cartRouter.patch("/update-cart", updateCart);
cartRouter.delete("/clear", clearCart);

export default cartRouter;
