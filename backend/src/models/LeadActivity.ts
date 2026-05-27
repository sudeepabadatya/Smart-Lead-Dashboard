import mongoose from "mongoose";

const leadActivitySchema =
  new mongoose.Schema(
    {

      leadId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lead",
      },

      leadName: {
        type: String,
      },

      action: {
        type: String,
        enum: [
          "CREATED",
          "UPDATED",
          "DELETED",
        ],
      },

      performedBy: {
        type: String,
      },

    },

    {
      timestamps: true,
    }
  );

export default mongoose.model(
  "LeadActivity",
  leadActivitySchema
);