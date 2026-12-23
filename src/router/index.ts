import express from "express";
import petsRouter from "../router/pets.router.js";
import adotanteRouter from "../router/adotante.router.js";
import abrigoRouter from "../router/abrigo.router.js";

const router = (app: express.Router) => {
  app.use("/pets", petsRouter);
  app.use("/adotante", adotanteRouter);
  app.use("/abrigo", abrigoRouter);
};

export default router;
