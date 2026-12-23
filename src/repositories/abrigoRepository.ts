import { Repository } from "typeorm";
import EnderecoEntity from "../entities/endereco.entity";
import { NaoEncontrado, RequisicaoRuim } from "../utils/manipulaErros";
import interfaceAbrigoRepository from "./interfaces/interfaceAbrigoRepository";
import AbrigoEntity from "../entities/abrigo.entity";

export default class AbrigoRepository implements interfaceAbrigoRepository {
  private repository: Repository<AbrigoEntity>;
  constructor(repository: Repository<AbrigoEntity>) {
    this.repository = repository;
  }

  private async verificaCelularExistente(celular: string) {
    return await this.repository.findOne({ where: { celular } });
  }

  async criaAbrigo(Abrigo: AbrigoEntity): Promise<void> {
    if (await this.verificaCelularExistente(Abrigo.celular)) {
      throw new RequisicaoRuim("Celular já cadastrado");
    }
    await this.repository.save(Abrigo);
  }

  async listaAbrigos(): Promise<AbrigoEntity[]> {
    return await this.repository.find();
  }

  async atualizarAbrigo(
    Abrigo: AbrigoEntity,
    id: number,
  ): Promise<AbrigoEntity> {
    const AbrigoExistente = await this.repository.findOneBy({ id });

    if (!AbrigoExistente) {
      throw new NaoEncontrado("Abrigo não encontrado");
    }

    Object.assign(AbrigoExistente, Abrigo);
    return await this.repository.save(AbrigoExistente);
  }

  async atualizaEnderecoAbrigo(
    idAbrigo: number,
    endereco: EnderecoEntity,
  ): Promise<AbrigoEntity> {
    const AbrigoExistente = await this.repository.findOne({
      where: { id: idAbrigo },
    });

    if (!AbrigoExistente) {
      throw new NaoEncontrado("Abrigo não encontrado");
    }

    const novoEndereco = new EnderecoEntity(endereco.cidade, endereco.estado);
    AbrigoExistente.endereco = novoEndereco;
    return await this.repository.save(AbrigoExistente);
  }

  async deletarAbrigo(id: number): Promise<AbrigoEntity> {
    const AbrigoExistente = await this.repository.findOneBy({ id });
    if (!AbrigoExistente) {
      throw new NaoEncontrado("Abrigo não encontrado");
    }

    await this.repository.remove(AbrigoExistente);
    AbrigoExistente.id = id;
    return AbrigoExistente;
  }
}
