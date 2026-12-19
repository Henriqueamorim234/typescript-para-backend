import express from "express";
import PetsController from "../controller/pets.controller";
import PetRepository from "../repositories/petRepository";
import { appDataSource } from "../config/dataSource";

const routerPets = express.Router();
const petRepository = new PetRepository(
  appDataSource.getRepository("PetEntity"),
  appDataSource.getRepository("AdotanteEntity"),
);
const petsController = new PetsController(petRepository);

routerPets.get("/", (req, res) => petsController.listaPets(req, res));
routerPets.get("/filtrarPorte", (req, res) =>
  petsController.buscaPetPeloPort(req, res),
);
routerPets.get("/filtarPets", (req, res) =>
  petsController.buscaPetPorCampoGenerico(req, res),
);
routerPets.post("/criar", (req, res) => petsController.criaPet(req, res));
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
