import asyncHandler from "../utils/AsyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { razorpay } from "../utils/RazorPay.js";
import crypto from "crypto";

const createUser = asyncHandler(async (req, res) => {
  const userData = req.body;

  if (!userData) {
    throw new ApiError(400, "User information not received");
  }

  if (!userData.name || !userData.email || !userData.gender || !userData.age) {
    throw new ApiError(400, "Incomplete data received");
  }

  const creationResponse = await User.create(userData);

  if (!creationResponse) {
    throw new ApiError(500, "Error creating User in the database");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, "User successfully created"), {});
});

const createOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  const order = await razorpay.orders.create({
    amount: amount * 100,
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  });

  if (!order) {
    throw new ApiError(500, "Failed to create an Order");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, "Order successfully placed", order));
});

const verifyOrder = asyncHandler((req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const sign = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign)
    .digest("hex");

  if (expectedSign === razorpay_signature) {
    return res
      .status(200)
      .json(new ApiResponse(200, "Payment verification successful", {}));
  } else {
    throw new ApiError(400, "Payment verification failed");
  }
});

export { createUser, createOrder, verifyOrder };
