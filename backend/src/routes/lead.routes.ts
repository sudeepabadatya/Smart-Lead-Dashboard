import express from "express";
import {createLead,getLeads,updateLead,deleteLead,getLeadById,} from "../controllers/lead.controller";
import {protect,} from "../middleware/auth.middleware";
import {authorizeRoles, roleMiddleware,} from "../middleware/role.middleware";

const router = express.Router();
router.get("/",protect,getLeads);
router.post("/",protect,createLead);
router.put("/:id",protect,updateLead);

router.delete(

  "/:id",

  protect,

  authorizeRoles("admin"),

  deleteLead

);
router.get("/:id",protect,getLeadById);
router.use(protect);

export default router;