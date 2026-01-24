import mongoose from "mongoose";

const speakerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Speaker name is required"],
    },
    role: {
      type: String,
      required: [true, "Speaker role is required"],
    },
    imageUrl: String,
    desc: String,
    career: String,
    accomplishment: String,
  },
  { timestamps: true },
);

export const Speaker = mongoose.model("Speaker", speakerSchema);
