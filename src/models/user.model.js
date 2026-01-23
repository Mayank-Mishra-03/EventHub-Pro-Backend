import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phoneNumber: {
      type: String,
      minLength: [10, "Phone number should be atleast 10 digits"],
      maxLength: [10, "Phone number should not exceed 10 digits"],
    },
    age: {
      type: Number,
      required: true,
      min: [18, "Attendee must be atleast 18 years old"],
      max: [99, "Age cannot exceed 99"],
    },
    address: String,
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    dietaryPreference: {
      type: String,
      enum: ["none", "vegan", "halal", "kosher", "vegetarian", "gluten-free"],
      default: "none",
    },
    referralSource: {
      type: String,
      enum: [
        "social-media",
        "friend",
        "email-newsletter",
        "search-engine",
        "other",
      ],
    },
    acceptedTerms: Boolean,
    selectedTier: {
      type: String,
      enum: ["standard", "premium", "VIP"],
      required: true,
      default: "standard",
    },
  },
  { timestamps: true },
);

export default User = mongoose.model("User", userSchema);
