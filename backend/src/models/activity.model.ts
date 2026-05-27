import mongoose from "mongoose";

const activitySchema =
  new mongoose.Schema(

    {

      action: {

        type: String,

        required: true,

      },

      leadName: {

        type: String,

        required: true,

      },

    },

    {

      timestamps: true,

    }

  );

export default mongoose.model(
  "Activity",
  activitySchema
);