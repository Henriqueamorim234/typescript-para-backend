import { Repository } from "typeorm";
import AdotanteEntity from "../entities/adotante.entity";
import interfaceAdotanteRepository from "./interfaces/interfaceAdotanteRepository";

export default class AdotanteRepository implements interfaceAdotanteRepository {
  private repository: Repository<AdotanteEntity>;
  constructor(repository: Repository<AdotanteEntity>) {
    this.repository = repository;
  }
  async criaAdotante(adotante: AdotanteEntity): Promise<void> {
    await this.repository.save(adotante);
  }
}
