import { Request, Response } from "express";

import Lead from "../models/Lead";

import LeadActivity from "../models/LeadActivity";

import Activity from "../models/activity.model";

// CREATE LEAD

export const createLead = async (
  req: Request,
  res: Response
) => {

  try {

    // CREATE LEAD

    const lead = await Lead.create(
      req.body
    );

    // LEAD ACTIVITY

    await LeadActivity.create({

      leadId: lead._id,

      leadName: lead.name,

      action: "CREATED",

      performedBy: "Admin",

    });

    // DASHBOARD ACTIVITY

    await Activity.create({

      action:
        "Lead Created",

      leadName:
        lead.name,

    });

    res.status(201).json({

      success: true,

      data: lead,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

// GET LEADS

export const getLeads = async (
  req: Request,
  res: Response
) => {

  try {

    const {
      search,
      status,
      source,
      sort = "latest",
      page = "1",
      limit = "10",
    } = req.query;

    const query: any = {};

    // SEARCH

    if (search) {

      query.$or = [

        {
          name: {
            $regex: search,
            $options: "i",
          },
        },

        {
          email: {
            $regex: search,
            $options: "i",
          },
        },

      ];

    }

    // STATUS FILTER

    if (status) {

      query.status = status;

    }

    // SOURCE FILTER

    if (source) {

      query.source = source;

    }

    // PAGINATION

    const pageNumber =
      Number(page);

    const limitNumber =
      Number(limit);

    const skip =
      (pageNumber - 1)
      * limitNumber;

    // SORT

    const sortOption: any =

      sort === "latest"

        ? { createdAt: -1 }

        : { createdAt: 1 };

    // FETCH DATA

    const [
      leads,
      total,
    ] = await Promise.all([

      Lead.find(query)

        .sort(sortOption)

        .skip(skip)

        .limit(limitNumber),

      Lead.countDocuments(query),

    ]);

    res.status(200).json({

      success: true,

      data: leads,

      pagination: {

        page: pageNumber,

        limit: limitNumber,

        total,

        totalPages:
          Math.ceil(
            total / limitNumber
          ),

      },

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

// UPDATE LEAD

export const updateLead = async (
  req: Request,
  res: Response
) => {

  try {

    const updatedLead =
      await Lead.findByIdAndUpdate(

        req.params.id,

        req.body,

        {
          new: true,
        }

      );

    if (!updatedLead) {

      return res.status(404).json({

        success: false,

        message:
          "Lead not found",

      });

    }

    // LEAD ACTIVITY

    await LeadActivity.create({

      leadId:
        updatedLead._id,

      leadName:
        updatedLead.name,

      action: "UPDATED",

      performedBy: "Admin",

    });

    // DASHBOARD ACTIVITY

    await Activity.create({

      action:
        "Lead Updated",

      leadName:
        updatedLead.name,

    });

    res.status(200).json({

      success: true,

      data: updatedLead,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

// DELETE LEAD

export const deleteLead = async (
  req: Request,
  res: Response
) => {

  try {

    // FIND LEAD

    const lead =
      await Lead.findById(
        req.params.id
      );

    if (!lead) {

      return res.status(404).json({

        success: false,

        message:
          "Lead not found",

      });

    }

    // LEAD ACTIVITY

    await LeadActivity.create({

      leadId:
        lead._id,

      leadName:
        lead.name,

      action: "DELETED",

      performedBy: "Admin",

    });

    // DASHBOARD ACTIVITY

    await Activity.create({

      action:
        "Lead Deleted",

      leadName:
        lead.name,

    });

    // DELETE LEAD

    await Lead.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({

      success: true,

      message:
        "Lead deleted successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,

      message:
        "Server Error",

    });

  }

};

// GET SINGLE LEAD

export const getLeadById =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const lead =
        await Lead.findById(
          req.params.id
        );

      if (!lead) {

        return res.status(404).json({

          success: false,

          message:
            "Lead not found",

        });

      }

      res.status(200).json({

        success: true,

        data: lead,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        success: false,

        message:
          "Server Error",

      });

    }

  };