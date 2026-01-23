import mongoose from "mongoose";

const speakerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    role: String,
    imageUrl: String,
    desc: String,
    career: String,
    accomplishment: String,
  },
  { timestamps: true },
);

export default Speaker = mongoose.model("Speaker", speakerSchema);
