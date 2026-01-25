import asyncHandler from "../utils/AsyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { User } from "../models/user.model.js";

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

export { createUser };
