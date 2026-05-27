import bcrypt from "bcryptjs";

import jwt from "jsonwebtoken";

import User from "../models/user";

export const registerUserService = async (
  name: string,
  email: string,
  password: string,
) => {
  // CHECK EXISTING USER

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  // HASH PASSWORD

  const hashedPassword = await bcrypt.hash(password, 10);

  // CREATE USER

  const user = await User.create({
    name,

    email,

    password: hashedPassword,

    role: "sales",
  });

  // GENERATE TOKEN

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },

    process.env.JWT_SECRET as string,

    {
      expiresIn: "7d",
    },
  );

  return {
    user,
    token,
  };
};

export const loginUserService = async (email: string, password: string) => {
  // FIND USER

  const user = await User.findOne({
    email,
  });
console.log(user);
  if (!user) {
    throw new Error("Invalid credentials");
  }

  // CHECK PASSWORD

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  // GENERATE TOKEN

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },

    process.env.JWT_SECRET as string,

    {
      expiresIn: "7d",
    },
  );

  return {
    user,
    token,
  };
};
