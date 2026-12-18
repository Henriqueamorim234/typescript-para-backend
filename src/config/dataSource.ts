import { DataSource } from "typeorm";
import PetEntity from "../entities/pet.entity.js";
import AdotanteEntity from "../entities/adotante.entity.js";

export const appDataSource = new DataSource({
  type: "sqlite",
  database: "./src/config/database.sqlite",
  entities: [PetEntity, AdotanteEntity],
  synchronize: true,
});
