import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    action: { type: String, required: true },
    leadName: { type: String, required: true },
    performedBy: { type: String, default: "Admin" },
    changes: [
      {
        field: String,
        oldValue: String,
        newValue: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Activity", activitySchema);
