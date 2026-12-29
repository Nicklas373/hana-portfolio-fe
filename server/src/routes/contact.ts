import { Router } from "express";
import { applicationApiVersion, contact } from "../constants/app";
import {
  contactInsertResponseMap,
  contactResponseMap,
} from "../interface/contact";
import { hnApiFetch } from "../services/hnapiServices";

const router = Router();

router.get("/contact", async (req, res, next) => {
  try {
    const response = await hnApiFetch(
      `/api/${applicationApiVersion}/${contact}`,
      {
        method: "GET",
      },
    );

    const responseBody: contactResponseMap = await response.json();
    return res.status(response.status).json(responseBody);
  } catch (error) {
    next(error);
  }
});

router.post("/contact", async (req, res, next) => {
  const body =
    req.body && typeof req.body === "object" && !Array.isArray(req.body)
      ? req.body
      : {};

  try {
    const response = await hnApiFetch(
      `/api/${applicationApiVersion}/${contact}`,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    );

    const responseBody: contactInsertResponseMap = await response.json();

    return res.status(response.status).json(responseBody);
  } catch (error) {
    next(error);
  }
});

export default router;
