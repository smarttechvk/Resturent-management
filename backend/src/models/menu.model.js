import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
    required: true,
  },
  desc: {
    type: String,
  },
  category: {
    type: String,
    required: true,
    enum: ["veg", "nonveg"],
    default: "veg",
  },
  price: {
    type: Number,
    required: true,
  },
  images: {
    type: [String],
    default: [],
  },
});

const menuModel = mongoose.model("menuModel", menuSchema);
export default menuModel;
