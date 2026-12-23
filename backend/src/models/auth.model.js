import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: { type: String, required: true },
});

const authModel = mongoose.model("authModel", authSchema);

export { authModel };
