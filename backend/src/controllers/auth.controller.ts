import { Request, Response } from "express";
import {
  registerUserService,
  loginUserService,
} from "../services/auth.service";
import { ApiResponse } from "../types/api";

// import {
//   successResponse,
//   errorResponse,
// } from "../utils/response";

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const { user, token } = await registerUserService(
      name,

      email,

      password,
    );

    const response: ApiResponse<any> = {
      success: true,

      data: {
        token,
        user,
      },
    };

    res.status(201).json(response);
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

//     // CHECK EXISTING USER

//     const existingUser =
//       await User.findOne({
//         email,
//       });

//     if (existingUser) {

//       return errorResponse(
//         res,
//         "User already exists",
//         400
//       );

//     }

//     // HASH PASSWORD

//     const hashedPassword =
//       await bcrypt.hash(password, 10);

//     // CREATE USER

//     const user = await User.create({

//       name,

//       email,

//       password: hashedPassword,

//       role,

//     });

//     // GENERATE TOKEN

//    const token = jwt.sign(

//   {
//     id: user._id,

//     role: user.role,
//   },

//   process.env.JWT_SECRET as string,

//   {
//     expiresIn: "7d",
//   }

// );

//     // SUCCESS RESPONSE

//     return successResponse(

//       res,

//       {
//         token,
//         user,
//       },

//       "Registration Successful",

//       201

//     );

//   } catch (error) {

//     console.log(error);

//     return errorResponse(
//       res,
//       "Server Error",
//       500
//     );

//   }
// };

// LOGIN
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const { user, token } = await loginUserService(
      email,

      password,
    );

    const response: ApiResponse<any> = {
      success: true,

      data: {
        token,
        user,
      },
    };

    res.status(200).json(response);
  } catch (error: any) {
    res.status(400).json({
      success: false,

      message: error.message,
    });
  }
};

//     // FIND USER

//     const user = await User.findOne({
//       email,
//     });

//     if (!user) {

//       return errorResponse(
//         res,
//         "User not found",
//         400
//       );

//     }

//     // CHECK PASSWORD

//     const isMatch =
//       await bcrypt.compare(
//         password,
//         user.password
//       );

//     if (!isMatch) {

//       return errorResponse(
//         res,
//         "Invalid credentials",
//         400
//       );

//     }

//     // GENERATE TOKEN

//     const token = jwt.sign(

//       {
//         id: user._id,
//       },

//       process.env.JWT_SECRET as string,

//       {
//         expiresIn: "7d",
//       }

//     );

//     // SUCCESS RESPONSE

//     return successResponse(

//       res,

//       {
//         token,
//         user,
//       },

//       "Login Successful"

//     );

//   } catch (error) {

//     console.log(error);

//     return errorResponse(
//       res,
//       "Server Error",
//       500
//     );

//   }
// };
