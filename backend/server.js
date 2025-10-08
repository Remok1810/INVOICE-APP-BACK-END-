import express from "express";
import cors from "cors";
import reportsRoutes from "./routes/reports.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/reports", reportsRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
