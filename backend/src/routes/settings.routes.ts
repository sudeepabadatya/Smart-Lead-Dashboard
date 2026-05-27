import express from "express";

import {
  getProfile,
  updateProfile,
  changePassword,
} from "../controllers/settings.controller";

import {
  protect,
} from "../middleware/auth.middleware";

const router =
  express.Router();

router.get(
  "/profile",
  protect,
  getProfile
);

router.put(
  "/profile",
  protect,
  updateProfile
);

router.put(
  "/password",
  protect,
  changePassword
);

export default router;