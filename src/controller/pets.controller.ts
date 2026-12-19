import { Request, Response } from "express";
import EnumEspecie from "../enum/enumEspecie.js";
import PetRepository from "../repositories/petRepository.js";
import PetEntity from "../entities/pet.entity.js";
import EnumPort from "../enum/enumPortEspecie.js";

export default class PetsController {
  constructor(private repository: PetRepository) {}

  async criaPet(req: Request, res: Response) {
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
      return res.status(201).json(petSalvo);
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "erro ao salvar pet" });
    }
  }

  async listaPets(req: Request, res: Response) {
    const listaPets = await this.repository.listaPets();
    return res.status(200).json(listaPets);
  }

  async buscaPetPeloPort(req: Request, res: Response) {
    const { porte } = req.query;
    try {
      const listaPets = await this.repository.buscaPetPeloPort(
        porte as EnumPort,
      );

      if (!listaPets) {
        return res.status(404).json("não foi possivel encontrar os pets");
      }

      return res.status(200).json({
        message: "filtro por porte concluido",
        listaPets,
      });
    } catch (error) {
      return res.status(500).json("erro interno no servidor");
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

  async atualizarPets(req: Request, res: Response) {
    const id = Number(req.params.id);

    const dados = <PetEntity>req.body;

    if (dados.especie && !Object.values(EnumEspecie).includes(dados.especie)) {
      return res.status(400).json({ error: "especie invalida" });
    }

    try {
      const petAtualizado = await this.repository.atualizarPets(dados, id);

      if (!petAtualizado) {
        return res.status(404).json("pet não encontrado");
      }
      return res.status(200).json({
        mensagem: "pet atualizado com sucesso",
        petAtualizado: petAtualizado,
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }

  async deletarPet(req: Request, res: Response) {
    const id = Number(req.params.id);

    try {
      const petDeletado = await this.repository.deletarPet(id);
      if (!petDeletado) {
        return res.status(404).json("pet não encontrado");
      }

      return res.status(200).json({
        message: "pet deletado com sucesso",
        petDeletado,
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno no servidor" });
    }
  }

  async adotarPet(req: Request, res: Response) {
    const { petId, idAdotante } = req.params;

    try {
      const adocao = await this.repository.adotarPet(
        Number(petId),
        Number(idAdotante),
      );

      if (!adocao) {
        return res
          .status(404)
          .json("não foi possivel achar o pet ou o adotante");
      }

      return res.status(200).json({
        message: "adoção de pet concluida",
        adocao,
      });
    } catch (error) {
      res.status(500).json(error);
    }
  }
}
