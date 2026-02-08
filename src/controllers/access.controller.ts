import { NextFunction, Request, Response } from "express";
import { StatusCode } from "../constants/statusCode";

class AccessController {
  signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
      return res.status(StatusCode.CREATED).json({
        code: StatusCode.CREATED,
        message: "Shop Signup!",
        metadata: {
          userId: 1,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}

export default new AccessController();
