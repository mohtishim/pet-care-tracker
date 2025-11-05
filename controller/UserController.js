// controller/UserController.js
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Signup
export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body; // matches frontend field
    if (!username || !email || !password)
      return res.status(400).json({ detail: "Missing required fields" });

    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ detail: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name: username, email, password: hashed });

    const access_token = generateToken(user._id);

    res.status(201).json({
      message: "User created",
      access_token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ detail: err.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ detail: "Missing required fields" });

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ detail: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ detail: "Wrong password" });

    const access_token = generateToken(user._id);

    res.json({
      message: "Login successful",
      access_token,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ detail: err.message });
  }
};

// Optional: get current user (protected)
export const me = async (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email }});
};
