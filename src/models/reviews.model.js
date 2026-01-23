import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
    },
    imageUrl: String,
    role: String,
    message: {
      type: String,
      required: [true, "Review message is required"],
    },
    value: String,
    starCount: {
      type: Number,
      enum: [1, 2, 3, 4, 5],
      required: true,
    },
  },
  { timestamps: true },
);

export default Review = mongoose.model("Review", reviewSchema);
