import { Router } from "express";
import {
  experienceListResponseMap,
  experienceResponseMap,
} from "../interface/experience";
import {
  applicationApiVersion,
  experience,
  experienceList,
} from "../constants/app";
import { hnApiFetch } from "../services/hnapiServices";

const router = Router();

router.get("/experience", async (req, res, next) => {
  try {
    const response = await hnApiFetch(
      `/api/${applicationApiVersion}/${experience}`,
      {
        method: "GET",
      },
    );

    const responseBody: experienceResponseMap = await response.json();

    return res.status(response.status).json(responseBody);
  } catch (error) {
    next(error);
  }
});

router.get("/experience/list", async (req, res, next) => {
  const rawCompany = req.query.company;
  const company = Array.isArray(rawCompany)
    ? String(rawCompany[0] ?? "")
    : typeof rawCompany === "string"
      ? rawCompany
      : "";

  try {
    const response = await hnApiFetch(
      `/api/${applicationApiVersion}/${experience}/${experienceList}?company=${encodeURIComponent(company)}`,
      {
        method: "GET",
      },
    );

    const responseBody: experienceListResponseMap = await response.json();

    return res.status(response.status).json(responseBody);
  } catch (error) {
    next(error);
  }
});

export default router;
