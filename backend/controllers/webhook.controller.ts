import type { Request, Response } from "express";
import asyncHandler from "express-async-handler";
import crypto, { sign } from "crypto";
import prisma from "../lib/prisma.js";

const TOLERANCE_SECONDS = 300;

function isValid(
  rawBody: string,
  signatureHeader: string,
  timestampHeader: string,
  secret: string,
) {
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - Number(timestampHeader)) > TOLERANCE_SECONDS) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${timestampHeader}.${rawBody}`)
    .digest("hex");

  const a = Buffer.from(signatureHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export const webhookController = asyncHandler(
  async (req: Request, res: Response) => {
    const signature = req.get("x-webhook-signature");
    const timestamp = req.get("x-webhook-timestamp");

    if (!signature || !timestamp) {
      return;
    }

    const isSignatureValid = isValid(
      req.body.toString("utf8"),
      signature,
      timestamp,
      process.env.ALPHAPAY_WEBHOOK_SECRET!,
    );

    if (!isSignatureValid) {
      return;
    }

    const notification = JSON.parse(req.body.toString("utf-8"));

    console.log(notification);

    if (!notification.data) {
      return;
    }

    const { orderId } = notification.data.metadata;
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
      include: {
        user: {
          select: {
            cartId: true,
          },
        },
      },
    });

    if (!order) {
      return;
    }

    if (!order.user.cartId) {
      return;
    }
    const payment = await prisma.payment.findUnique({
      where: {
        orderId,
      },
    });

    if (!payment) {
      return;
    }

    if (notification.event === "transaction.success") {
      await prisma.$transaction([
        prisma.order.update({
          where: {
            id: orderId,
          },
          data: {
            status: "PROCESSING",
          },
        }),
        prisma.payment.update({
          where: {
            id: payment.id,
          },
          data: {
            status: "SUCCESS",
            externalId: notification.data.id,
          },
        }),
        prisma.cartItems.deleteMany({
          where: {
            cartId: order.user.cartId,
          },
        }),
      ]);
    } else if (notification.event === "transaction.cancelled") {
      await prisma.$transaction([
        prisma.order.update({
          where: {
            id: orderId,
          },
          data: {
            status: "CANCELLED",
          },
        }),
        prisma.payment.update({
          where: {
            id: payment.id,
            externalId: notification.payment.id,
          },
          data: {
            status: "CANCELLED",
          },
        }),
      ]);
    } else if (notification.event === "transaction.failed") {
      await prisma.$transaction([
        prisma.order.update({
          where: {
            id: orderId,
          },
          data: {
            status: "CANCELLED",
          },
        }),
        prisma.payment.update({
          where: {
            id: payment.id,
          },
          data: {
            status: "FAILURE",
            externalId: notification.data.id,
          },
        }),
      ]);
    }
    res.status(200).send("Ok");
  },
);
