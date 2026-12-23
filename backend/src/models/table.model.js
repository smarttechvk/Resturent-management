import mongoose from "mongoose";

const TableSchema = new mongoose.Schema(
  {
    floor: {
      type: String,
      required: true,
      trim: true,
    },

    tableNumber: {
      type: Number,
      required: true,
      min: 1,
    },

    chairs: {
      type: Number,
      required: true,
      enum: [1, 2, 3, 4, 5, 6, 8, 10],
    },

    section: {
      type: String,
      enum: ["indoor", "outdoor", "rooftop"],
      default: "indoor",
    },
    status: {
      type: String,
      enum: ["available", "occupied", "reserved", "maintenance"],
      default: "available",
    },
  },
  { timestamps: true },
);

TableSchema.index({ floor: 1, tableNumber: 1 }, { unique: true });

const tableModel = mongoose.model("Table", TableSchema);

export { tableModel };
