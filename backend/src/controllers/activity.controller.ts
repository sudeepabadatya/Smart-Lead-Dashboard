import {
  Request,
  Response,
} from "express";

import LeadActivity
from "../models/LeadActivity";

export const
getLeadActivities =
async (
  req: Request,
  res: Response
) => {

  try {

    const activities =
      await LeadActivity.find({

        leadId:
          req.params.id,

      }).sort({
        createdAt: -1,
      });

    res.status(200).json({

      success: true,

      data: activities,

    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: "Server error",

    });

  }
};