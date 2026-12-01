import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import categoryRouter from "./routes/category.routes.js";
import subCategoryRouter from "./routes/subcategory.routes.js";
import productRouter from "./routes/product.routes.js";
import cartRouter from "./routes/cart.routes.js";
import reviewRouter from "./routes/reviews.routes.js";
import orderRouter from "./routes/order.routes.js";
import type { Request, Response } from "express";
import webhookRouter from "./routes/webhook.routes.js";
import paymentRouter from "./routes/payment.routes.js";

// Creating express server
const app = express();
const PORT = process.env.PORT || 5000;

app.use("/webhook", webhookRouter);

// Basic Middlewares
app.use(express.json());
app.use(
  cors({
    origin: [String(process.env.FRONTEND_URL)],
    credentials: true,
  }),
);
app.use(cookieParser());

// Routes

app.get("/", async (req: Request, res: Response) => {
  res.status(200).send("API IS LIVE!!!");
});

app.use("/api/v1", (_req, res, next) => {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Vercel-CDN-Cache-Control", "no-store");
  res.setHeader("X-Backend-Reached", "true");
  next();
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/subcategory", subCategoryRouter);
app.use("/api/v1/product", productRouter);
app.use("/api/v1/cart", cartRouter);
app.use("/api/v1/review", reviewRouter);
app.use("/api/v1/order", orderRouter);
app.use("/api/v1/payment", paymentRouter);

// Error Middleware
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
