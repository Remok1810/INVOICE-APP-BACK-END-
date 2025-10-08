import mongoose from "mongoose";

const TcsSchema = new mongoose.Schema({
  invoice: String,
  name: String,
  amount: Number,
  country: String,
  gst: Number,
  total: Number,
  month: String,
  date: String,
  type: { type: String, default: "tcs" }
});

export default mongoose.model("Tcs", TcsSchema);
