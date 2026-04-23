import { User, IUser } from "../models/User";
import { AppError } from "../utils/AppError";
import { UserRole } from "../types";

export const getUserById = async (
  id: string,
  requesterId: string,
  requesterRole: UserRole,
): Promise<IUser> => {
  if (requesterRole !== "admin" && requesterId !== id) {
    throw new AppError("Forbidden", 403);
  }

  const user = await User.findById(id);
  if (!user) throw new AppError("User not found", 404);

  return user;
};

export const getAllUsers = async (): Promise<IUser[]> => {
  return User.find();
};

export const deactivateUser = async (
  targetId: string,
  requesterId: string,
  requesterRole: UserRole,
): Promise<IUser> => {
  if (requesterRole !== "admin" && requesterId !== targetId) {
    throw new AppError("Forbidden", 403);
  }

  const user = await User.findByIdAndUpdate(
    targetId,
    { isActive: false },
    { new: true },
  );

  if (!user) throw new AppError("User not found", 404);

  return user;
};
