import express from "express";
import AbrigoController from "../controller/abrigo.controller";
import AbrigoRepository from "../repositories/abrigoRepository";
import { appDataSource } from "../config/dataSource";
import { middlewaresValidadorBodyAbrigo } from "../middlewares/validadores/abrigoRequestBody";
import { RequestHandler } from "express-serve-static-core";
import { middlewaresValidadorBodyEndereco } from "../middlewares/validadores/enderecoRequestBody";

const routerAbrigo = express.Router();
const abrigoRepository = new AbrigoRepository(
  appDataSource.getRepository("AbrigoEntity"),
);
const abrigoController = new AbrigoController(abrigoRepository);
const validateBodyAbrigo: RequestHandler = (req, res, next) =>
  middlewaresValidadorBodyAbrigo(req, res, next);
const validateBodyEndereco: RequestHandler = (req, res, next) =>
  middlewaresValidadorBodyEndereco(req, res, next);

routerAbrigo.get("/", (req, res) =>
  abrigoController.listaAbrigos(req, res),
);
routerAbrigo.post("/criar", validateBodyAbrigo, (req, res) =>
  abrigoController.criaAbrigo(req, res),
);
routerAbrigo.put("/:id/atualizar", (req, res) =>
  abrigoController.atualizarAbrigo(req, res),
);
routerAbrigo.patch(
  "/:id/atualizar/endereco",
  validateBodyEndereco,
  (req, res) => abrigoController.atualizaEnderecoAbrigo(req, res),
);
routerAbrigo.delete("/:id/deletar", (req, res) =>
  abrigoController.deletarAbrigo(req, res),
);

export default routerAbrigo;
