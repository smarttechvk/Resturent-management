import { authModel } from "../models/auth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function registerUser(req, res) {
  try {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const isUserAlreadyRegister = await authModel.findOne({ email });

    if (isUserAlreadyRegister) {
      return res.status(400).json({
        message: "User Already Register",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await authModel.create({
      fullname,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_TOKEN, {
      expiresIn: "1d",
    });

    res.cookie("token", token);

    return res.status(201).json({
      message: "User register successfully",
      user: {
        name: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("User creation failed:", error);

    return res.status(500).json({
      message: "User registration failed",
      error: error.message,
    });
  }
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await authModel.findOne({ email });

  if (!user) {
    return (
      res.status(400),
      json({
        message: "Invalid username or password",
      })
    );
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid user or password",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_TOKEN,
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "user loged in successfully",
  });
}

export { registerUser, loginUser };
