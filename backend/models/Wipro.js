import mongoose from "mongoose";

const WiproSchema = new mongoose.Schema({
  invoice: String,
  name: String,
  amount: Number,
  country: String,
  gst: Number,
  total: Number,
  month: String,
  date: String,
  type: { type: String, default: "wipro" }
});

export default mongoose.model("Wipro", WiproSchema);
