import { Request, Response } from "express";
import EnumEspecie from "../enum/enumEspecie.js";
import PetRepository from "../repositories/petRepository.js";
import PetEntity from "../entities/pet.entity.js";
import EnumPort from "../enum/enumPortEspecie.js";
import {
  TiposRequestBodyPet,
  TiposRequestParamsPet,
  TiposResposnseBodyPet,
} from "../types/tiposPets.js";
import { RequisicaoRuim } from "../utils/manipulaErros.js";
import { EnumHttpStatusCode } from "../enum/enumHttpStatusCode.js";

export default class PetsController {
  constructor(private repository: PetRepository) {}

  async criaPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { adotado, especie, dataDeNascimento, nome, porte } = <PetEntity>(
      req.body
    );

    const novoPet: PetEntity = new PetEntity(
      nome,
      especie,
      dataDeNascimento,
      adotado,
      porte,
    );

    await this.repository.criaPet(novoPet);
    return res
      .status(EnumHttpStatusCode.CREATED)
      .json({ data: { id: novoPet.id, nome, especie, porte } });
  }

  async listaPets(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const listaPets = await this.repository.listaPets();
    const data = listaPets.map((p) => {
      return {
        id: p.id,
        nome: p.nome,
        especie: p.especie,
        porte: p.porte !== null ? p.porte : undefined,
      };
    });
    return res.status(EnumHttpStatusCode.OK).json({ data });
  }

  async buscaPetPeloPort(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { porte } = req.query;

    const listaPets = await this.repository.buscaPetPeloPort(porte as EnumPort);

    const data = listaPets.map((p) => {
      return {
        id: p.id,
        nome: p.nome,
        especie: p.especie,
        porte: p.porte,
      };
    });

    return res.status(EnumHttpStatusCode.OK).json({
      message: "filtro por porte concluido",
      data,
    });
  }

  async buscaPetPorCampoGenerico(req: Request, res: Response) {
    const { campo, valor } = req.query;

    const listaPets = await this.repository.buscaPetPorCampoGenerico(
      campo as keyof PetEntity,
      valor as string,
    );

    return res.status(EnumHttpStatusCode.OK).json({
      message: "filtro concluido",
      listaPets,
    });
  }

  async atualizarPets(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const id = Number(req.params.id);

    const dados = <PetEntity>req.body;

    if (dados.especie && !Object.values(EnumEspecie).includes(dados.especie)) {
      throw new RequisicaoRuim("especie invalida");
    }

    const petAtualizado = await this.repository.atualizarPets(dados, id);

    return res.status(EnumHttpStatusCode.OK).json({
      message: "pet atualizado com sucesso",
      data: {
        id: petAtualizado.id,
        nome: petAtualizado.nome,
        especie: petAtualizado.especie,
        porte: petAtualizado.porte,
      },
    });
  }

  async deletarPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const id = Number(req.params.id);

    const petDeletado = await this.repository.deletarPet(id);

    return res.status(EnumHttpStatusCode.OK).json({
      message: "pet deletado com sucesso",
      data: {
        id: petDeletado.id,
        nome: petDeletado.nome,
        especie: petDeletado.especie,
        porte: petDeletado.porte,
      },
    });
  }

  async adotarPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { petId, idAdotante } = req.params;

    await this.repository.adotarPet(
      Number(petId),
      Number(idAdotante),
    );

    return res.status(EnumHttpStatusCode.OK).json({
      message: "adoção de pet concluida",
    });
  }
}
