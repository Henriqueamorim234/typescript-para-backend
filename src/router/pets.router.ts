import express from "express";
import PetsController from "../controller/pets.controller";

const routerPets = express.Router();

const petsController = new PetsController();

routerPets.get("/", petsController.listaPets);
routerPets.post("/criar", petsController.criaPet);
routerPets.put("/:id/atualizar", petsController.atualizarPets);
routerPets.delete("/:id/deletar", petsController.deletarPet);

export default routerPets;
