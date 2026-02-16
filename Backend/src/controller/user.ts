// import { Request, Response } from "express";
// const jwt = require("jsonwebtoken");

// // Temporary in-memory storage
// let users: any[] = [];

// /**
//  * Signup Controller
//  */
// export const signup = (req: Request, res: Response) => {
//   const { name, email, password } = req.body;

//   if (!name || !email || !password) {
//     return res.status(400).json({
//       message: "All fields are required",
//     });
//   }

//   const existingUser = users.find((u) => u.email === email);

//   if (existingUser) {
//     return res.status(400).json({
//       message: "User already exists",
//     });
//   }

//   const newUser = {
//     id: Date.now(),
//     name,
//     email,
//     password, // ⚠️ no hashing yet
//   };

//   users.push(newUser);

//   return res.status(201).json({
//     message: "User registered successfully",
//   });
// };

// /**
//  * Login Controller
//  */
// export const login = (req: Request, res: Response) => {
//   const { email, password } = req.body;

//   const user = users.find((u) => u.email === email);

//   if (!user || user.password !== password) {
//     return res.status(401).json({
//       message: "Invalid email or password",
//     });
//   }

//   const token = jwt.sign(
//     { id: user.id, email: user.email },
//     "secretkey",
//     { expiresIn: "1h" }
//   );

//   return res.status(200).json({
//     message: "Login successful",
//     token,
//   });
// };

// /**
//  * Get Logged In User (Protected Example)
//  */
// export const getMe = (req: Request, res: Response) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader) {
//     return res.status(401).json({
//       message: "No token provided",
//     });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, "secretkey");
//     return res.status(200).json(decoded);
//   } catch (error) {
//     return res.status(401).json({
//       message: "Invalid token",
//     });
//   }
// };
// middlewares/auth.middleware.ts
// controllers/auth.controller.ts
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { AuthService } from "../service/user";

export const signup = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, password } = req.body;
    const result = await AuthService.signup(name, email, password);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await AuthService.login(email, password);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
};

export const getMe = (req: AuthRequest, res: Response) => {
  // No JWT logic here anymore!
  res.status(200).json(req.user);
};
