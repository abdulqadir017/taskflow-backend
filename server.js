import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "node:dns";
import cors from "cors";
import helmet from "helmet";



import authRoutes from "./src/routes/authRoutes.js"; // Auth routes import kiye
import taskRoutes from "./src/routes/taskRoutes.js";

// Custom DNS Servers force set karein (Cloudflare + Google DNS)
dns.setServers([
    "1.1.1.1", "8.8.8.8"
]);

// 1. Config environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;



// Security & Middleware Setup
app.use(helmet());
app.use(cors()); // Permissive CORS for development
// 2. Middleware
app.use(express.json());

// 3. Database Connection
const connectDB = async () => {
    if (!MONGO_URI) {
        console.error("❌ Error: .env file se MONGO_URI nahi mil rahi!");
        return;
    }

    try {
        await mongoose.connect(MONGO_URI);
        console.log("=========================================");
        console.log("✅ MongoDB Connected Successfully to Authentication DB!");
        console.log("=========================================");
    } catch (error) {
        console.log("=========================================");
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        console.log("=========================================");
    }
};

connectDB();

// 4. API Routes Mounting
app.use("/api/auth", authRoutes); // Sign Up & Login endpoints

app.use("/api/tasks", taskRoutes); // Task routes mounting

// 5. Base Route
app.get("/", (req, res) => {
    res.send("Authentication API is running smoothly! 🔥");
});

// 6. Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is running beautifully on port ${PORT}`);
});