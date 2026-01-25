import { Router } from "express";
import {
  addDummyDataOfSpeakers,
  getAllSpeakers,
} from "../controllers/speaker.controller.js";
import {
  addDummyDataOfReviews,
  getAllReviews,
} from "../controllers/review.controller.js";

const router = Router();

//speaker endpoints
router.route("/getSpeakers").get(getAllSpeakers);
router.route("/addDummyDataSpeakers").post(addDummyDataOfSpeakers);

//reviews endpoints
router.route("/getReviews").get(getAllReviews);
router.route("/addDummyDataReviews").post(addDummyDataOfReviews);

export default router;
