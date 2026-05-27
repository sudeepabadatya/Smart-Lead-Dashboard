import { Request, Response } from "express";

import {
  createLeadService,
  getLeadsService,
  updateLeadService,
  deleteLeadService,
  getLeadByIdService,
} from "../services/lead.service";

import LeadActivity from "../models/LeadActivity";

import Activity from "../models/activity.model";
import { ApiResponse } from "../types/api";

// CREATE LEAD

export const createLead = async (req: Request, res: Response) => {
  try {
    // CREATE LEAD

    const lead = await createLeadService(req.body);

    // LEAD ACTIVITY

    await LeadActivity.create({
      leadId: lead._id,

      leadName: lead.name,

      action: "CREATED",

      performedBy: "Admin",
    });

    // DASHBOARD ACTIVITY

    await Activity.create({
      action: "Lead Created",

      leadName: lead.name,
    });

    const response: ApiResponse<any> = {
      success: true,

      data: lead,
    };

    res.status(201).json(response);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

// GET LEADS

export const getLeads = async (req: Request, res: Response) => {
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

    const pageNumber = Number(page);

    const limitNumber = Number(limit);

    const skip = (pageNumber - 1) * limitNumber;

    // SORT

    const sortOption: any =
      sort === "latest" ? { createdAt: -1 } : { createdAt: 1 };

    // FETCH DATA

    const { leads, total } = await getLeadsService(
      query,

      sortOption,

      skip,

      limitNumber,
    );

    const response: ApiResponse<any> = {
      success: true,

      data: {
        leads,

        pagination: {
          page: pageNumber,

          limit: limitNumber,

          total,

          totalPages: Math.ceil(total / limitNumber),
        },
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

// UPDATE LEAD
export const updateLead = async (req: Request, res: Response) => {
  try {
    // FIND OLD LEAD
    const oldLead = await getLeadByIdService(req.params.id as string);

    if (!oldLead) {
      return res.status(404).json({
        success: false,

        message: "Lead not found",
      });
    }

    // TRACK CHANGES

    const changes = [];

    // NAME

    if (req.body.name && oldLead.name !== req.body.name) {
      changes.push({
        field: "name",

        oldValue: oldLead.name,

        newValue: req.body.name,
      });
    }

    // EMAIL

    if (req.body.email && oldLead.email !== req.body.email) {
      changes.push({
        field: "email",

        oldValue: oldLead.email,

        newValue: req.body.email,
      });
    }

    // STATUS

    if (req.body.status && oldLead.status !== req.body.status) {
      changes.push({
        field: "status",

        oldValue: oldLead.status,

        newValue: req.body.status,
      });
    }

    // SOURCE

    if (req.body.source && oldLead.source !== req.body.source) {
      changes.push({
        field: "source",

        oldValue: oldLead.source,

        newValue: req.body.source,
      });
    }

    // UPDATE LEAD

    const updatedLead = await updateLeadService(
      req.params.id as string,

      req.body,
    );

    // LEAD TIMELINE ACTIVITY

    await LeadActivity.create({
      leadId: updatedLead?._id,

      leadName: updatedLead?.name,

      action: "UPDATED",

      performedBy: "Admin",
    });

    // DASHBOARD ACTIVITY

    await Activity.create({
      action: "Lead Updated",

      leadName: updatedLead?.name,

      performedBy: "Admin",

      changes,
    });

    const response: ApiResponse<any> = {
      success: true,

      data: updatedLead,
    };

    res.status(200).json(response);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

// DELETE LEAD

export const deleteLead = async (req: Request, res: Response) => {
  try {
    // FIND LEAD

    const lead = await getLeadByIdService(req.params.id as string);

    if (!lead) {
      return res.status(404).json({
        success: false,

        message: "Lead not found",
      });
    }

    // LEAD ACTIVITY

    await LeadActivity.create({
      leadId: lead._id,

      leadName: lead.name,

      action: "DELETED",

      performedBy: "Admin",
    });

    // DASHBOARD ACTIVITY

    await Activity.create({
      action: "Lead Deleted",

      leadName: lead.name,
    });

    // DELETE LEAD

    await deleteLeadService(req.params.id as string);

    const response: ApiResponse<any> = {
      success: true,

      message: "Lead deleted successfully",
    };

    res.status(200).json(response);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};

// GET SINGLE LEAD

export const getLeadById = async (req: Request, res: Response) => {
  try {
    const lead = await getLeadByIdService(req.params.id as string);

    if (!lead) {
      return res.status(404).json({
        success: false,

        message: "Lead not found",
      });
    }

    const response: ApiResponse<any> = {
      success: true,

      data: lead,
    };

    res.status(200).json(response);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: "Server Error",
    });
  }
};
