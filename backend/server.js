import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import feedbackRoutes from "./routes/FeedbackRoutes.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/feedback", feedbackRoutes);
const PORT = process.env.PORT || 5000;
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
