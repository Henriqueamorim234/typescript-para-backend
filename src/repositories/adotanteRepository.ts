import { Repository } from "typeorm";
import AdotanteEntity from "../entities/adotante.entity";
import interfaceAdotanteRepository from "./interfaces/interfaceAdotanteRepository";
import EnderecoEntity from "../entities/endereco.entity";
import { NaoEncontrado, RequisicaoRuim } from "../utils/manipulaErros";

export default class AdotanteRepository implements interfaceAdotanteRepository {
  private repository: Repository<AdotanteEntity>;
  constructor(repository: Repository<AdotanteEntity>) {
    this.repository = repository;
  }

  private async verificaCelularExistente(celular: string) {
    return await this.repository.findOne({ where: { celular } });
  }

  async criaAdotante(adotante: AdotanteEntity): Promise<void> {
    if (await this.verificaCelularExistente(adotante.celular)) {
      throw new RequisicaoRuim("Celular já cadastrado");
    }
    await this.repository.save(adotante);
  }

  async listaAdotante(): Promise<AdotanteEntity[]> {
    return await this.repository.find();
  }

  async atualizarAdotante(
    adotante: AdotanteEntity,
    id: number,
  ): Promise<AdotanteEntity> {
    const adotanteExistente = await this.repository.findOneBy({ id });

    if (!adotanteExistente) {
      throw new NaoEncontrado("adotante não encontrado");
    }

    Object.assign(adotanteExistente, adotante);
    return await this.repository.save(adotanteExistente);
  }

  async atualizaEnderecoAdotante(
    idAdotante: number,
    endereco: EnderecoEntity,
  ): Promise<AdotanteEntity> {
    const adotanteExistente = await this.repository.findOne({
      where: { id: idAdotante },
    });

    if (!adotanteExistente) {
      throw new NaoEncontrado("adotante não encontrado");
    }

    const novoEndereco = new EnderecoEntity(endereco.cidade, endereco.estado);
    adotanteExistente.endereco = novoEndereco;
    return await this.repository.save(adotanteExistente);
  }

  async deletarAdotante(id: number): Promise<AdotanteEntity> {
    const adotanteExistente = await this.repository.findOneBy({ id });
    if (!adotanteExistente) {
      throw new NaoEncontrado("adotante não encontrado");
    }

    await this.repository.remove(adotanteExistente);
    adotanteExistente.id = id;
    return adotanteExistente;
  }
}
