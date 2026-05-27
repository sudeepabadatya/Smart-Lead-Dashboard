import mongoose,{ Schema } from "mongoose";
export interface ILead {
    name: string;
    email: string;
    status: 'new' | 'contacted' | 'qualified' | 'lost';
    source: 'website' | 'referral' | 'social media' | 'other';
}
const leadSchema = new mongoose.Schema(
  {

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "New",
        "Contacted",
        "Qualified",
        "Lost",
      ],
      default: "New",
    },

    source: {
      type: String,
      enum: [
        "Website",
        "Instagram",
        "Referral",
      ],
      default: "Website",
    },

  },

  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Lead",
  leadSchema
);
   