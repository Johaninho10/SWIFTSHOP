import type { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import prisma from "../lib/prisma.js";
import axios from "axios";
import jwt from "jsonwebtoken";

export const createOrder = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user } = req;

      if (!process.env.ALPHAPAY_SECRET_KEY) {
        throw new Error("Api key required");
      }

      if (!user) {
        throw new Error();
      }

      if (!user.cartId) {
        throw new Error("Cart not found");
      }

      const cartItems = await prisma.cartItems.findMany({
        where: {
          cartId: user.cartId,
        },
        include: {
          product: true,
        },
      });

      if (cartItems.length === 0) {
        throw new Error("Your cart is empty!");
      }

      const subTotal = cartItems.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0,
      );
      const fees = subTotal * 0.1;

      const total = Math.round(subTotal + fees);

      const { payment, order } = await prisma.$transaction(async (tx) => {
        const order = await tx.order.create({
          data: {
            userId: user.id,
          },
        });

        const payment = await tx.payment.create({
          data: {
            amount: total,
            orderId: order.id,
          },
        });

        const orderItemsInputs = cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          color: item.color,
          orderId: order.id,
        }));

        const orderItems = await tx.orderItem.createMany({
          data: orderItemsInputs,
        });

        return { order, payment, orderItems };
      });

      const body = {
        amount: total,
        currency: "XAF",
        description: `Order ${order.id}`,
        customer_email: user.email,
        customer_name: `${user.firstname} ${user.lastname}`,
        country: "CM",
        metadata: {
          orderId: order.id,
        },
        return_url: process.env.RETURN_URL + `/${payment.reference}`,
      };

      const { data } = await axios.post(
        "https://sandbox-api.alphapay.me/api/v1/checkout-sessions/",
        body,
        {
          headers: {
            Authorization: `Bearer ${process.env.ALPHAPAY_SECRET_KEY}`,
          },
        },
      );

      await prisma.payment.update({
        where: {
          id: payment.id,
        },
        data: {
          externalReference: data.data.slug,
        },
      });

      const paymentToken = jwt.sign(
        { reference: payment.reference },
        process.env.JWT_SECRET_KEY!,
        { expiresIn: "10m" },
      );

      res
        .status(200)
        .cookie("paymentToken", paymentToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "PRODUCTION",
          maxAge: 10 * 60 * 1000,
          sameSite: process.env.NODE_ENV === "PRODUCTION" ? "none" : "lax",
        })
        .json({
          success: true,
          checkoutUrl: data.data.checkout_url,
        });
    } catch (error: any) {
      console.log(error);
      throw new Error("Payment attemps failed");
    }
  },
);