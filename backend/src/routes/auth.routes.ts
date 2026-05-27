import express from "express";

import {
  register,
  loginUser,
} from "../controllers/auth.controller";

import {
  body,
} from "express-validator";

const router = express.Router();

// REGISTER

router.post(

  "/register",

  [

    body("name")
      .notEmpty()
      .withMessage("Name required"),

    body("email")
      .isEmail()
      .withMessage("Invalid email"),

    body("password")
      .isLength({
        min: 6,
      })
      .withMessage(
        "Password must be at least 6 characters"
      ),

  ],

  register

);

// LOGIN

router.post(

  "/login",

  [

    body("email")
      .isEmail()
      .withMessage("Invalid email"),

    body("password")
      .notEmpty()
      .withMessage("Password required"),

  ],

  loginUser

);

export default router;