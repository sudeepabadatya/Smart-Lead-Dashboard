import express from "express";

import cors from "cors";

import morgan from "morgan";

import helmet from "helmet";

import rateLimit from "express-rate-limit";


import leadRoutes from "./routes/lead.routes";

import authRoutes from "./routes/auth.routes";

import analyticsRoutes from "./routes/analytics.routes";

import activityRoutes from "./routes/activity.routes";

import { errorHandler }
from "./middleware/error.middleware";
import settingsRoutes
from "./routes/settings.routes";
const app = express();

// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.use(helmet());



// RATE LIMIT

const authLimiter =
  rateLimit({

    windowMs:
      15 * 60 * 1000,

    max: 10,

    message:
      "Too many login attempts",

  });

// ROUTES

app.use(
  "/api/auth",
  authLimiter,
  authRoutes
);

app.use(
  "/api/leads",
  leadRoutes
);

app.use(
  "/api/analytics",
  analyticsRoutes
);

app.use(
  "/api/activities",
  activityRoutes
);
app.use(
  "/api/settings",
  settingsRoutes
);
// ERROR HANDLER

app.use(errorHandler);

export default app;