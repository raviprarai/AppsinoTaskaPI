import mongoose from "mongoose";
import createModel from "../utils/models.js";

const BugsSchema = new mongoose.Schema(
  {
    error: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: Number,
      default: 500,
    },
    code: {
      type: String,
      default: "ERR_GENERIC",
      index: true, 
    },
    meta: {
      type: Object,
      default: {},
    },
    request: {
      method: { type: String },
      url: { type: String },
      headers: { type: Object },
      body: { type: Object },
    },
  },
  {
    timestamps: true, 
    collection: "bugs",
  }
);

BugsSchema.index({ createdAt: -1 });

const BugsModel = createModel("Bugs", BugsSchema);

export default BugsModel;
