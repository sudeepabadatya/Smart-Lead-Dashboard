import express from "express";

import {
  getLeadActivities,
} from "../controllers/activity.controller";

const router =
  express.Router();

router.get(
  "/:id",
  getLeadActivities
);

export default router;