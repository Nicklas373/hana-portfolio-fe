import cors from "cors";
import crypto from "crypto";
import express, { NextFunction, Request, Response } from "express";
import { config } from "./lib/config";
import pinoConfig from "./lib/pino/config";
import pino from "pino";
import pinoHttp from "pino-http";
import contact from "./routes/contact";
import experience from "./routes/experience";
import projects from "./routes/project";
import { nvErrorWrapper } from "./lib/wrapper/errorWrapper";
import { APP_REQUEST_ERROR, APP_UNEXPECTED_ERROR } from "./constants/app";
import { errorFormatter, getBodyParserError } from "./lib/helper";
import path from "path";

// Init express JS
const app = express();
const buildPath = path.resolve(__dirname, "../../dist");
const baseUrl = (config.app.basePath ?? "").replace(/\/+$/, "");

// Disable some headers
app.disable("x-powered-by");

// Init app configuration
app.set("trust proxy", 1);
app.use(
  cors({
    origin:
      config.app.corsOrigins
        ?.split(",")
        .map((origin) => origin.trim())
        .filter(Boolean) || [],
    methods: ["GET", "POST"],
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(baseUrl || "/", express.static(buildPath));
app.use(
  pinoHttp({
    autoLogging: {
      ignore: (req) => req.url === `${baseUrl}/api/v1/health`,
    },
    customLogLevel: (_req, res) => {
      if (res.statusCode >= 500) {
        return "error";
      }
      if (res.statusCode >= 400) {
        return "warn";
      }
      return "silent";
    },
    genReqId: (req) => {
      const id = req.headers["x-request-id"];
      return (Array.isArray(id) ? id[0] : id) ?? crypto.randomUUID();
    },
    logger: pinoConfig,
    serializers: {
      req: pino.stdSerializers.wrapRequestSerializer((req) => ({
        id: req.raw.id,
        url: req.raw.url,
        method: req.raw.method,
        param: req.params,
        query: req.query,
      })),
      res: pino.stdSerializers.wrapResponseSerializer((res) => ({
        status: res.raw?.statusCode ?? 0,
      })),
      err: pino.stdSerializers.err,
    },
  }),
);

// Init app route
app.use(`${baseUrl}/api/v1`, contact);
app.use(`${baseUrl}/api/v1`, experience);
app.use(`${baseUrl}/api/v1`, projects);
app.get(`${baseUrl}/api/v1/health`, (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "Healthy upstream",
    data: [],
    error: null,
  });
});
app.get(
  baseUrl ? [baseUrl, `${baseUrl}/{*any}`] : "{*any}",
  (req, res, next) => {
    if (
      req.path === `${baseUrl}/api` ||
      req.path.startsWith(`${baseUrl}/api/`)
    ) {
      return next();
    }

    return res.sendFile(path.join(buildPath, "index.html"));
  },
);
app.use((req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    status: 404,
    message: `Route not found: ${req.method} ${req.path}`,
    data: [],
    error: null,
  });
});
app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(error);
  }

  const reqLogger = req.log ?? pinoConfig;

  const clientError = getBodyParserError(error);
  if (clientError) {
    reqLogger.warn({ err: error }, APP_REQUEST_ERROR);
    return res.status(clientError.status).json({
      success: false,
      status: clientError.status,
      message: clientError.message,
      data: [],
      error: null,
    });
  }

  if (error instanceof nvErrorWrapper) {
    reqLogger.warn({ err: error }, APP_REQUEST_ERROR);
    try {
      return res.status(error.status).json({
        success: false,
        status: error.status,
        message: errorFormatter(error.message),
        data: [],
        error: errorFormatter(error.error),
      });
    } catch (formatError) {
      reqLogger.error({ err: formatError }, "Failed to format nvErrorWrapper");
      return res.status(error.status).json({
        success: false,
        status: error.status,
        message: APP_REQUEST_ERROR,
        data: [],
        error: null,
      });
    }
  }

  reqLogger.error({ err: error }, APP_UNEXPECTED_ERROR);
  return res.status(500).json({
    success: false,
    status: 500,
    message: APP_REQUEST_ERROR,
    data: [],
    error: APP_UNEXPECTED_ERROR,
  });
});

export default app;
