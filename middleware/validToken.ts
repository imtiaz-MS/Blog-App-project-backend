// middleware/validToken.ts

import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

interface CustomJwtPayload extends JwtPayload {
  user: {
    id: string;
    name: string;
    phone: string;
  };
}

export const validToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  let token: string;
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (authHeader) {
    const headerValue = Array.isArray(authHeader) ? authHeader[0] : authHeader;

    if (headerValue.toLowerCase().startsWith("bearer")) {
      token = headerValue.split(" ")[1];
    } else {
      token = headerValue;
    }
 

    try {
      // Check if ACCESS_TOKEN_SECRET exists
      if (!process.env.ACCESS_TOKEN_SECRET) {
        res.status(500);
        throw new Error("Server configuration error");
      }

  
      // Verify token with proper typing
      const decoded = jwt.verify(
        token,
        process.env.ACCESS_TOKEN_SECRET
      ) as CustomJwtPayload;

 

      if (!decoded.id) {
        res.status(401);
        throw new Error("User not authorized");
      }

      // Type assertion for req.user
      (req as any).user = decoded;

   
      next();
    } catch (error) {
      res.status(401);
      throw new Error("Invalid or expired token");
    }
  } else {
    res.status(401);
    throw new Error("Authorization is missing");
  }
};
