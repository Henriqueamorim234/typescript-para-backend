import { Repository } from "typeorm";
import PetEntity from "../entities/pet.entity";
import AdotanteEntity from "../entities/adotante.entity";
import InterfacePetsRepository from "./interfaces/interfacePetsRepository";
import EnumPort from "../enum/enumPortEspecie";
import { NaoEncontrado } from "../utils/manipulaErros";

export default class PetRepository implements InterfacePetsRepository {
  private repository: Repository<PetEntity>;
  private repositoryAdotante: Repository<AdotanteEntity>;
  constructor(
    repository: Repository<PetEntity>,
    repositoryAdotante: Repository<AdotanteEntity>,
  ) {
    this.repository = repository;
    this.repositoryAdotante = repositoryAdotante;
  }

  async criaPet(pet: PetEntity): Promise<PetEntity> {
    return this.repository.save(pet);
  }

  async buscaPetPeloPort(porte: EnumPort): Promise<PetEntity[]> {
    const petsFiltrados = await this.repository.find({ where: { porte } });
    if (petsFiltrados.length < 1) {
      throw new NaoEncontrado("nenhum pet encontrado com esse porte");
    }

    return petsFiltrados;
  }

  async buscaPetPorCampoGenerico<Tipo extends keyof PetEntity>(
    campo: Tipo,
    valor: PetEntity[Tipo],
  ): Promise<PetEntity[]> {
    const petsFiltrados = await this.repository.find({
      where: { [campo]: valor },
    });
    if (petsFiltrados.length < 1) {
      throw new NaoEncontrado("não foi possivel encontrar os pets");
    }

    return petsFiltrados;
  }

  async listaPets(): Promise<PetEntity[]> {
    return await this.repository.find();
  }
  async atualizarPets(pet: PetEntity, id: number): Promise<PetEntity> {
    const petExistente = await this.repository.findOneBy({ id });
    if (!petExistente) {
      throw new NaoEncontrado("pet não encontrado");
    }

    Object.assign(petExistente, pet);

    return await this.repository.save(petExistente);
  }
  async deletarPet(id: number): Promise<PetEntity> {
    const petExistente = await this.repository.findOneBy({ id });
    if (!petExistente) {
      throw new NaoEncontrado("pet não encontrado");
    }

    await this.repository.remove(petExistente);

    return { ...petExistente, id };
  }

  async adotarPet(
    idPet: number,
    idAdotante: number,
  ): Promise<AdotanteEntity> {
    const petAdotado = await this.repository.findOne({
      where: { id: idPet },
    });

    const adotante = await this.repositoryAdotante.findOne({
      where: { id: idAdotante },
    });

    if (!petAdotado) {
      throw new NaoEncontrado("pet não encontrado");
    }

    if (!adotante) {
      throw new NaoEncontrado("adotante não encontrado");
    }

    petAdotado.adotado = true;
    petAdotado.adotante = adotante;
    await this.repository.save(petAdotado);

    return await this.repositoryAdotante.findOneOrFail({
      where: { id: idAdotante },
      relations: { pets: true },
    });
  }
}
