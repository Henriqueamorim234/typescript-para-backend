import express from "express";
import PetsController from "../controller/pets.controller";
import PetRepository from "../repositories/petRepository";
import { appDataSource } from "../config/dataSource";
import { RequestHandler } from "express-serve-static-core";
import { middlewaresValidadorBodyPet } from "../middlewares/validadores/petRequestBody";

const routerPets = express.Router();
const petRepository = new PetRepository(
  appDataSource.getRepository("PetEntity"),
  appDataSource.getRepository("AdotanteEntity"),
);
const petsController = new PetsController(petRepository);
const validateBodyPets: RequestHandler = (req, res, next) =>
  middlewaresValidadorBodyPet(req, res, next);

routerPets.get("/", (req, res) => petsController.listaPets(req, res));
routerPets.get("/filtrarPorte", (req, res) =>
  petsController.buscaPetPeloPort(req, res),
);
routerPets.get("/filtarPets", (req, res) =>
  petsController.buscaPetPorCampoGenerico(req, res),
);
routerPets.post("/criar", middlewaresValidadorBodyPet, (req, res) =>
  petsController.criaPet(req, res),
);
routerPets.put("/:id/atualizar", (req, res) =>
  petsController.atualizarPets(req, res),
);
routerPets.patch("/:petId/adotar/:idAdotante", (req, res) =>
  petsController.adotarPet(req, res),
);
routerPets.delete("/:id/deletar", (req, res) =>
  petsController.deletarPet(req, res),
);

export default routerPets;
