import expressAsyncHandler from "express-async-handler";
import User from "../models/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "dotenv";
import { Request, Response } from "express";
config();

export const registration = expressAsyncHandler(
  async (req: Request, res: Response) => {
    const { name, phone, password } = req.body;
    if (!name || !phone || !password) {
      res.status(400);
      throw new Error("All fields are mandatory");
    }

    const userAviable = await User.findOne({ phone });

    if (userAviable) {
      res.status(400);
      throw new Error("This user is already exist");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      phone,
      password: hashedPassword,
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        phone: user.phone,
      });
    }
  }
);

export const login = expressAsyncHandler(
  async (req: Request, res: Response) => {
    const { phone, password } = req.body;
    if (!phone || !password) {
      res.status(400);
      throw new Error("All fields are mandatory");
    }

    const user = await User.findOne({ phone });
    if (user && (await bcrypt.compare(password, user.password))) {
      if (!process.env.ACCESS_TOKEN_SECRET) {
        res.status(500);
        throw new Error("Server configuration error");
      }

      const accessToken = jwt.sign(
        {
          id: user._id,
          name: user.name,
          phone: user.phone,
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "10h" }
      );

      res.status(200).json(accessToken);
    } else {
      res.status(401);
      throw new Error("phone number and password doesn't match");
    }
  }
);
export const currentUser = expressAsyncHandler(
  async (req: Request, res: Response) => {
    const authReq = req as any;
    res.json({
      user: authReq.user,
      message: "This is current",
    });
  }
);
