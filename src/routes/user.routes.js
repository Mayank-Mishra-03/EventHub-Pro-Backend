import { Router } from "express";
import {
  addDummyDataOfSpeakers,
  getAllSpeakers,
} from "../controllers/speaker.controller.js";

const router = Router();

router.route("/getSpeakers").get(getAllSpeakers);
router.route("/addDummyDataSpeakers").post(addDummyDataOfSpeakers);

export default router;
