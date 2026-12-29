import { Router } from "express";
import { applicationApiVersion, projects } from "../constants/app";
import { projectResponseMap } from "../interface/project";
import { hnApiFetch } from "../services/hnapiServices";

const router = Router();

router.get("/project", async (req, res, next) => {
  try {
    const response = await hnApiFetch(
      `/api/${applicationApiVersion}/${projects}`,
      {
        method: "GET",
      },
    );

    const responseBody: projectResponseMap = await response.json();

    return res.status(response.status).json(responseBody);
  } catch (error) {
    next(error);
  }
});

export default router;
