import {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt from "jsonwebtoken";

export const protect =
  async (
    req: any,
    res: Response,
    next: NextFunction
  ) => {

    try {

      const token =
        req.headers.authorization
          ?.split(" ")[1];

      if (!token) {

        return res.status(401).json({

          success: false,

          message: "Unauthorized",

        });

      }

      const decoded =
        jwt.verify(

          token,

          process.env.JWT_SECRET as string

        );

      req.user = decoded;

      next();

    } catch (error) {

      return res.status(401).json({

        success: false,

        message: "Invalid token",

      });

    }

  };