import { Request } from "express";
import { Types } from "mongoose";

export type UserRole = "admin" | "user";

export interface JwtPayload {
  id: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}
