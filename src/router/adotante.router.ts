import express from "express";
import AdotanteController from "../controller/adotante.controller";
import AdotanteRepository from "../repositories/adotanteRepository";
import { appDataSource } from "../config/dataSource";

const routerAdotante = express.Router();
const adotanteRepository = new AdotanteRepository(
  appDataSource.getRepository("AdotanteEntity"),
);
const adotanteController = new AdotanteController(adotanteRepository);

routerAdotante.get("/", (req, res) =>
  adotanteController.listaAdotante(req, res),
);
routerAdotante.post("/criar", (req, res) =>
  adotanteController.criaAdotante(req, res),
);
routerAdotante.post("/:id/atualizar", (req, res) =>
  adotanteController.atualizarAdotante(req, res),
);
routerAdotante.post("/:id/deletar", (req, res) =>
  adotanteController.deletarAdotante(req, res),
);

export default routerAdotante;
