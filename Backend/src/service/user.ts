// services/auth.service.ts
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

interface User {
  id: number;
  name: string;
  email: string;
  password: string; // This will store the hashed password
}

let users: User[] = []; // temporary in-memory store

export class AuthService {
  static async signup(name: string, email: string, password: string) {
    if (!name || !email || !password) {
      throw new Error("All fields are required");
    }

    const existingUser = users.find((u) => u.email === email);

    if (existingUser) {
      throw new Error("User already exists");
    }

    // Hash the password with bcrypt (10 salt rounds)
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser: User = {
      id: Date.now(),
      name,
      email,
      password: hashedPassword, // Store hashed password
    };

    users.push(newUser);

    return { message: "User registered successfully" };
  }

  static async login(email: string, password: string) {
    const user = users.find((u) => u.email === email);

    if (!user) {
      throw new Error("Invalid email or password");
    }

    // Compare provided password with hashed password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const jwtSecret = process.env.JWT_SECRET || "secretkey";
    
    const token = jwt.sign(
      { id: user.id, email: user.email },
      jwtSecret,
      { expiresIn: "1h" }
    );

    return {
      message: "Login successful",
      token,
    };
  }

  static verifyToken(token: string) {
    const jwtSecret = process.env.JWT_SECRET || "secretkey";
    return jwt.verify(token, jwtSecret);
  }
}
