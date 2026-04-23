import { Response } from "express";
import { AuthRequest } from "../types";
import * as userService from "../services/user.service";
import catchAsync from "../utils/catchAsync";

export const getUser = catchAsync(async (req: AuthRequest, res: Response) => {
  const user = await userService.getUserById(
    String(req.params.id),
    req.user!.id,
    req.user!.role,
  );
  res.status(200).json(user);
});

export const getUsers = catchAsync(async (_req: AuthRequest, res: Response) => {
  const users = await userService.getAllUsers();
  res.status(200).json(users);
});

export const deactivateUser = catchAsync(
  async (req: AuthRequest, res: Response) => {
    const user = await userService.deactivateUser(
      String(req.params.id),
      req.user!.id,
      req.user!.role,
    );
    res.status(200).json(user);
  },
);
