import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.json({ message: "Email already used!" });

    const user = await User.create({ name, email, password });

    res.json({
      message: "Registered successfully",
      token: generateToken(user._id)
    });
  } catch (error) {
    res.json({ message: "Server Error" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ message: "User not found" });

    const match = await user.matchPassword(password);
    if (!match) return res.json({ message: "Wrong password" });

    res.json({
      message: "Login successful",
      token: generateToken(user._id)
    });
  } catch (error) {
    res.json({ message: "Server Error" });
  }
};
