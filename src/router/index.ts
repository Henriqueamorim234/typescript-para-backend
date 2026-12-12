import express from "express";
import petsRouter from "../router/pets.router.js";

const router = (app: express.Router) => {
  app.use("/pets", petsRouter);
};

export default router;
