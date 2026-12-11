import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Management API is running");
});

app.get("/api/test", (req, res) => {
    res.json({
        message: "Frontend connected with backend successfully!"
    });
});

export default app;