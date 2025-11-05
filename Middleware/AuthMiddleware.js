// Middleware/AuthMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ detail: "Not authorized, no token" });
    }

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ detail: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(404).json({ detail: "User not found" });

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ detail: "Invalid or expired token" });
  }
};
