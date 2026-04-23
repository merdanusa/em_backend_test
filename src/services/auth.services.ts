import jwt from "jsonwebtoken";
import { User, IUser } from "../models/User";
import { AppError } from "../utils/AppError";
import { JwtPayload } from "../types";

interface RegisterDto {
  fullName: string;
  birthDate: Date;
  email: string;
  password: string;
}

interface LoginDto {
  email: string;
  password: string;
}

interface AuthResult {
  token: string;
  user: IUser;
}

const signToken = (payload: JwtPayload): string => {
  return jwt.sign(
    payload,
    process.env.JWT_SECRET as string,
    {
      expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
    } as jwt.SignOptions,
  );
};

export const register = async (dto: RegisterDto): Promise<AuthResult> => {
  const existing = await User.findOne({ email: dto.email });
  if (existing) throw new AppError("Email already in use", 409);

  const user = await User.create(dto);

  const token = signToken({ id: user.id, role: user.role });
  return { token, user };
};

export const login = async (dto: LoginDto): Promise<AuthResult> => {
  const user = await User.findOne({ email: dto.email }).select("+password");
  if (!user) throw new AppError("Invalid credentials", 401);

  const isMatch = await user.comparePassword(dto.password);
  if (!isMatch) throw new AppError("Invalid credentials", 401);

  if (!user.isActive) throw new AppError("Account is deactivated", 403);

  const token = signToken({ id: user.id, role: user.role });
  return { token, user };
};
