import dotenv from "dotenv";
import express, { Express, NextFunction, Request, Response } from "express";
import morgan from "morgan";
import helmet from "helmet";
import compression from "compression";

// init modules
dotenv.config();

const app: Express = express();

// init middleware
app.use(morgan("dev"));
app.use(helmet());
app.use(compression());

// init db
import "./dbs/init.mongo.main";

// init routers
import router from "./routers/index";
app.use("/", router);

// handling error
app.use((req: Request, res: Response, next: NextFunction) => {
  const error = new Error("Not Found");
  (error as any).status = 404;
  next(error);
});

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = error.status || 500;
  return res.status(statusCode).json({
    status: "error",
    code: statusCode,
    message: error.message || "Internal Server Error",
  });
});

export default app;
