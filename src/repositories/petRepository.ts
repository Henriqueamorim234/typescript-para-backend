import { Repository } from "typeorm";
import PetEntity from "../entities/pet.entity";
import InterfacePetsRepository from "./interfaces/interfacePetsRepository";

export default class PetRepository implements InterfacePetsRepository {
  private repository: Repository<PetEntity>;
  constructor(repository: Repository<PetEntity>) {
    this.repository = repository;
  }

  async criaPet(pet: PetEntity): Promise<PetEntity> {
    return this.repository.save(pet);
  }
  async listaPets(): Promise<PetEntity[]> {
    return await this.repository.find();
  }
  async atualizarPets(pet: PetEntity, id: number): Promise<PetEntity | null> {
    const petExistente = await this.repository.findOneBy({ id });
    if (!petExistente) {
      return null;
    }

    Object.assign(petExistente, pet);

    return await this.repository.save(petExistente);
  }
  async deletarPet(id: number): Promise<PetEntity | null> {
    const petExistente = await this.repository.findOneBy({ id });
    if (!petExistente) {
      return null;
    }

    await this.repository.remove(petExistente);

    return { ...petExistente, id };
  }
}
