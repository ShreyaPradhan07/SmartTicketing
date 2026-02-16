// middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Invalid token format",
    });
  }

  try {
    const jwtSecret = process.env.JWT_SECRET ;
    if (!jwtSecret) {
        throw new Error("JWT_SECRET not defined");
    }

    const decoded = jwt.verify(token, jwtSecret);

    req.user = decoded; // attach user to request

    next(); // move to controller
  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
};
