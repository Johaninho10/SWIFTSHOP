import type { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import prisma from "../lib/prisma.js";

export const getPaymentStatus = asyncHandler(
  async (req: Request<{ reference: string }, unknown>, res: Response) => {
    const { reference } = req.params;
    const { user } = req;

    if (!reference?.trim()) {
      throw new Error("The id is required");
    }

    if (!user) {
      throw new Error();
    }

    const payment = await prisma.payment.findUnique({
      where: {
        reference,
      },
      include: {
        order: true,
      },
    });

    if (!payment) {
      throw new Error("Payment not found");
    }

    if (user.id !== payment.order.userId) {
      throw new Error("You are not allowed to get this information");
    }

    res.status(200).json({
      success: true,
      status: payment.status,
    });
  },
);
