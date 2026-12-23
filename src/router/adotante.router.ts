import express from "express";
import AdotanteController from "../controller/adotante.controller";
import AdotanteRepository from "../repositories/adotanteRepository";
import { appDataSource } from "../config/dataSource";
import { middlewaresValidadorBodyAdotante } from "../middlewares/validadores/adotanteRequestBody";
import { RequestHandler } from "express-serve-static-core";
import { middlewaresValidadorBodyEndereco } from "../middlewares/validadores/enderecoRequestBody";

const routerAdotante = express.Router();
const adotanteRepository = new AdotanteRepository(
  appDataSource.getRepository("AdotanteEntity"),
);
const adotanteController = new AdotanteController(adotanteRepository);
const validateBodyAdotante: RequestHandler = (req, res, next) =>
  middlewaresValidadorBodyAdotante(req, res, next);
const validateBodyEndereco: RequestHandler = (req, res, next) =>
  middlewaresValidadorBodyEndereco(req, res, next);

routerAdotante.get("/", (req, res) =>
  adotanteController.listaAdotante(req, res),
);
routerAdotante.post("/criar", validateBodyAdotante, (req, res) =>
  adotanteController.criaAdotante(req, res),
);
routerAdotante.put("/:id/atualizar", (req, res) =>
  adotanteController.atualizarAdotante(req, res),
);
routerAdotante.patch(
  "/:id/atualizar/endereco",
  validateBodyEndereco,
  (req, res) => adotanteController.atualizaEnderecoAdotante(req, res),
);
routerAdotante.delete("/:id/deletar", (req, res) =>
  adotanteController.deletarAdotante(req, res),
);

export default routerAdotante;
