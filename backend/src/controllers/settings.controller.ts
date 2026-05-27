import { Request, Response } from "express";

import bcrypt from "bcryptjs";

import User from "../models/user";
interface AuthRequest extends Request {
  user?: any;
}
export const getProfile =
  async (
    req: AuthRequest,
    res: Response
  ) => {

    try {

      const user =
        await User.findById(
          req.user.id
        ).select("-password");

      res.status(200).json({

        success: true,

        data: user,

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message:
          "Failed to fetch profile",

      });

    }

  };

export const updateProfile =
  async (
    req: AuthRequest,
    res: Response
  ) => {

    try {

      const {
        name,
      } = req.body;

      const user =
        await User.findByIdAndUpdate(

          req.user.id,

          {
            name,
          },

          {
            new: true,
          }

        ).select("-password");

      res.status(200).json({

        success: true,

        data: user,

        message:
          "Profile updated",

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message:
          "Failed to update profile",

      });

    }

  };

export const changePassword =
  async (
    req: AuthRequest,
    res: Response
  ) => {

    try {

      const {
        currentPassword,
        newPassword,
      } = req.body;

      const user =
        await User.findById(
          req.user.id
        );

      if (!user) {

        return res.status(404).json({

          success: false,

          message:
            "User not found",

        });

      }

      const isMatch =
        await bcrypt.compare(
          currentPassword,
          user.password
        );

      if (!isMatch) {

        return res.status(400).json({

          success: false,

          message:
            "Current password incorrect",

        });

      }

      const hashedPassword =
        await bcrypt.hash(
          newPassword,
          10
        );

      user.password =
        hashedPassword;

      await user.save();

      res.status(200).json({

        success: true,

        message:
          "Password updated",

      });

    } catch (error) {

      res.status(500).json({

        success: false,

        message:
          "Failed to change password",

      });

    }

  };