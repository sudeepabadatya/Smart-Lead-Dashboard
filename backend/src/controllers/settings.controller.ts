import { Request, Response } from "express";

import bcrypt from "bcryptjs";
import User from "../models/user";
import { ApiResponse } from "../types/api";
interface AuthRequest extends Request {
  user?: any;
}
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    const response: ApiResponse<any> = {
      success: true,

      data: user,
    };

    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<any> = {
      success: false,

      message: "Failed to fetch profile",
    };

    res.status(500).json(response);
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { name } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,

      {
        name,
      },

      {
        new: true,
      },
    ).select("-password");

    const response: ApiResponse<any> = {
      success: true,

      data: user,

      message: "Profile updated",
    };

    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<any> = {
      success: false,

      message: "Failed to update profile",
    };

    res.status(500).json(response);
  }
};

export const changePassword = async (req: AuthRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      const response: ApiResponse<any> = {
        success: false,

        message: "User not found",
      };

      return res.status(404).json(response);
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      const response: ApiResponse<any> = {
        success: false,

        message: "Current password incorrect",
      };

      return res.status(400).json(response);
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;

    await user.save();

    const response: ApiResponse<any> = {
      success: true,

      message: "Password updated",
    };

    res.status(200).json(response);
  } catch (error) {
    const response: ApiResponse<any> = {
      success: false,

      message: "Failed to change password",
    };

    res.status(500).json(response);
  }
};
