import { constans } from "../constans";
import { Request, Response, NextFunction } from "express";
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = res.statusCode ? res.statusCode : 500;

  console.error("Error:", {
    statusCode,
    message: err.message,
    stack: err.stack,
  });

  switch (statusCode) {
    case constans.VALIDATION_ERR:
      res.json({
        title: "validation failed",
        message: err.message,
        stackTrace: err.stack,
      });
      break;

    case constans.NOTFOUND:
      res.json({
        title: "NOT FOUND",
        message: err.message,
        stackTrace: err.stack,
      });
      break;
    case constans.FORBIDDEN:
      res.json({
        title: "forbidden",
        message: err.message,
        stackTrace: err.stack,
      });
      break;
    case constans.UNAUTHORIZED:
      res.json({
        title: "unauthorized",
        message: err.message,
        stackTrace: err.stack,
      });
      break;
    case constans.SERVER_ERR:
      res.json({
        title: "server err",
        message: err.message,
        stackTrace: err.stack,
      });
      break;

    default:
      console.log("There is no error");
  }
};
