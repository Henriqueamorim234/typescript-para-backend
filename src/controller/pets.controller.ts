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

export default class PetsController {
  constructor(private repository: PetRepository) {}

  async criaPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { adotado, especie, dataDeNascimento, nome, porte } = <PetEntity>(
      req.body
    );

    if (!Object.values(EnumEspecie).includes(especie)) {
      return res.status(400).json({ error: "especie invalida" });
    }

    if (porte && !(porte in EnumPort)) {
      return res.status(400).json({ error: "porte invalido" });
    }

    const novoPet: PetEntity = new PetEntity(
      nome,
      especie,
      dataDeNascimento,
      adotado,
      porte,
    );

    try {
      const petSalvo = await this.repository.criaPet(novoPet);
      return res
        .status(201)
        .json({ data: { id: novoPet.id, nome, especie, porte } });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "erro ao salvar pet" });
    }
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
        porte: p.porte,
      };
    });
    return res.status(200).json({ data });
  }

  async buscaPetPeloPort(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { porte } = req.query;
    try {
      const listaPets = await this.repository.buscaPetPeloPort(
        porte as EnumPort,
      );

      if (!listaPets) {
        throw new Error();
      }

      const data = listaPets.map((p) => {
        return {
          id: p.id,
          nome: p.nome,
          especie: p.especie,
          porte: p.porte,
        };
      });

      return res.status(200).json({
        message: "filtro por porte concluido",
        data,
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }

  async buscaPetPorCampoGenerico(req: Request, res: Response) {
    const { campo, valor } = req.query;

    try {
      const listaPets = await this.repository.buscaPetPorCampoGenerico(
        campo as keyof PetEntity,
        valor as string,
      );

      if (!listaPets) {
        return res.status(404).json("não foi possivel encontrar os pets");
      }

      return res.status(200).json({
        message: "filtro concluido",
        listaPets,
      });
    } catch (error) {
      return res.status(500).json("erro interno no servidor");
    }
  }

  async atualizarPets(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const id = Number(req.params.id);

    const dados = <PetEntity>req.body;

    if (dados.especie && !Object.values(EnumEspecie).includes(dados.especie)) {
      return res.status(400).json({ error: "especie invalida" });
    }

    try {
      const petAtualizado = await this.repository.atualizarPets(dados, id);

      if (!petAtualizado) {
        throw new Error();
      }
      return res.status(200).json({
        message: "pet atualizado com sucesso",
        data: {
          id: petAtualizado.id,
          nome: petAtualizado.nome,
          especie: petAtualizado.especie,
          porte: petAtualizado.porte,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }

  async deletarPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const id = Number(req.params.id);

    try {
      const petDeletado = await this.repository.deletarPet(id);
      if (!petDeletado) {
        throw new Error();
      }

      return res.status(200).json({
        message: "pet deletado com sucesso",
        data: {
          id: petDeletado.id,
          nome: petDeletado.nome,
          especie: petDeletado.especie,
          porte: petDeletado.porte,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }

  async adotarPet(
    req: Request<TiposRequestParamsPet, {}, TiposRequestBodyPet>,
    res: Response<TiposResposnseBodyPet>,
  ) {
    const { petId, idAdotante } = req.params;

    try {
      const adocao = await this.repository.adotarPet(
        Number(petId),
        Number(idAdotante),
      );

      if (!adocao) {
        throw new Error();
      }

      return res.status(200).json({
        message: "adoção de pet concluida",
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }
}
