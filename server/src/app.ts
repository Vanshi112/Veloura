import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import authRoutes from"./routes/auth.routes";
import clothesRoutes from "./routes/clothes.routes";
import dashboardRoutes from "./routes/dashboard.routes";
const app = express();

// MIDDLEWARES
app.use(express.json());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, postman)
      if (!origin) return callback(null, true);
      // Dynamically allow requesting origin for credentials support
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(helmet());
app.use(compression());
app.use(cookieParser());
app.use(morgan("dev"));
app.use("/api/clothes", clothesRoutes);

//TEST ROUTE 
app.get("/", (req, res) => {
  res.send(" Veloura Backend is Running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
export default app;