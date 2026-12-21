import type { Request, Response, NextFunction } from "express";
import asyncHandler from "express-async-handler";
import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import type { User } from "../generated/prisma/client.js";
import bcrypt from "bcryptjs";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

interface AuthPayload extends JwtPayload {
  userId: string;
}

interface CartPayload extends JwtPayload {
  cartId: string;
}

// Get User informations

export const getUser = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { user } = req;

    if (!user) {
      throw new Error();
    }
    const result = {
      id: user.id,
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      role: user.role,
    };

    res.setHeader("Cache-Control", "private, no-store");

    res.status(200).json({
      success: true,
      user: result,
    });
  },
);

export const getWishList = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { user } = req;

    if (!user) {
      throw new Error();
    }

    let wishList = await prisma.wish.findMany({
      where: {
        userId: user.id,
      },
      include: {
        product: {
          include: {
            images: {
              select: {
                url: true,
              },
            },
          },
        },
      },
    });

    const productsIDs = wishList.map((wish) => wish.productId);

    const reviewsGroup = await prisma.review.groupBy({
      by: "productId",
      where: {
        productId: {
          in: productsIDs,
        },
      },
      _avg: {
        rate: true,
      },
      _count: {
        id: true,
      },
    });

    const products: any = wishList
      .map((wish) => wish.product)
      .map((product: any) => {
        const reviewGroup = reviewsGroup.find(
          (item) => item.productId === product.id,
        );

        product.rate = reviewGroup?._avg.rate || 0;
        product.reviews = reviewGroup?._count.id || 0;

        return product;
      });

    res.status(200).json({
      success: true,
      products,
    });
  },
);

export const getCart = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.cookies;
    let cartId;

    if (token) {
      const { userId } = jwt.verify(
        token,
        String(process.env.JWT_SECRET_KEY),
      ) as AuthPayload;
      const user = await prisma.user.findUnique({
        where: {
          id: userId,
        },
      });
      if (!user?.cartId) {
        throw new Error("No cart id");
      }
      cartId = user.cartId;
    } else {
      const { cartToken } = req.cookies;
      if (!cartToken) {
        throw new Error("Cart token missing");
      }
      ({ cartId } = jwt.verify(
        cartToken,
        String(process.env.JWT_SECRET_KEY),
      ) as CartPayload);
    }

    const cart = (
      await prisma.cart.findUnique({
        where: {
          id: cartId,
        },
        select: {
          cartItems: {
            select: {
              product: {
                include: {
                  images: {
                    select: {
                      url: true,
                    },
                  },
                },
              },
              quantity: true,
              color: true,
            },
          },
        },
      })
    )?.cartItems;

    if (!cart) {
      throw new Error("Cart not found");
    }

    res.status(200).json({
      success: true,
      cart,
    });
  },
);

export const getOrders = asyncHandler(async (req: Request, res: Response) => {
  const { user } = req;

  if (!user) {
    throw new Error();
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
    },
    include: {
      orderItems: {
        include: {
          product: {
            select: {
              images: {
                select: {
                  url: true,
                },
              },
              price: true,
            },
          },
        },
      },
      payment: {
        select: {
          amount: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  res.status(200).json({
    success: true,
    orders,
  });
});

export const updateInformations = asyncHandler(
  async (
    req: Request<{}, unknown, { firstname: string; lastname: string }>,
    res: Response,
  ) => {
    const { firstname, lastname } = req.body;
    const { user } = req;

    if (!user) {
      throw new Error();
    }

    if (!firstname?.trim() || !lastname?.trim()) {
      throw new Error("The firstname and the last name are required");
    }

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        firstname,
        lastname,
      },
    });

    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.firstname,
        firstname: firstname.trim(),
        lastname: lastname.trim(),
      },
      message: "Informations updated successfully",
    });
  },
);

export const updatePassword = asyncHandler(
  async (
    req: Request<{}, unknown, { currentPassword: string; newPassword: string }>,
    res: Response,
  ) => {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword.trim() || !newPassword.trim()) {
      throw new Error("The current password and the new password are required");
    }

    if (newPassword.length < 6) {
      throw new Error("The password must have at least 6 characters");
    }

    const { user } = req;

    if (!user) {
      throw new Error();
    }

    const passwordMatch = await bcrypt.compare(currentPassword, user.password);

    if (!passwordMatch) {
      throw new Error("Incorrect password");
    }

    const newPasswordHash = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: {
        id: user.id,
      },
      data: {
        password: newPasswordHash,
      },
    });

    res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  },
);
