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

  async listaAdotante(): Promise<AdotanteEntity[]> {
    return await this.repository.find();
  }

  async atualizarAdotante(
    adotante: AdotanteEntity,
    id: number,
  ): Promise<AdotanteEntity | null> {
    const adotanteExistente = await this.repository.findOneBy({ id });

    if (!adotanteExistente) {
      return null;
    }

    Object.assign(adotanteExistente, adotante);
    return await this.repository.save(adotanteExistente);
  }

  async deletarAdotante(id: number): Promise<AdotanteEntity | null> {
    const adotanteExistente = await this.repository.findOneBy({ id });
    if (!adotanteExistente) {
      return null;
    }

    await this.repository.remove(adotanteExistente);

    return { ...adotanteExistente, id };
  }
}
