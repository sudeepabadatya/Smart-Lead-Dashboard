import {
  Request,
  Response,
  NextFunction,
} from "express";

interface AuthRequest
  extends Request {

  user?: any;

}

export const roleMiddleware = (
  roles: string[]
) => {

  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {

    if (
      !req.user ||
      !roles.includes(req.user.role)
    ) {

      return res.status(403).json({
        message: "Access denied",
      });

    }

    next();

  };
};
export const authorizeRoles =
  (...roles: string[]) => {

    return (
      req: any,
      res: Response,
      next: NextFunction
    ) => {

      if (
        !roles.includes(
          req.user.role
        )
      ) {

        return res.status(403).json({

          success: false,

          message: "Access denied",

        });

      }

      next();

    };

  };