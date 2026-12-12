import { Request, Response } from "express";
import tipoPet from "../types/tiposPets.js";

let listaDePets: tipoPet[] = [];

export default class PetsController {
  criaPet(req: Request, res: Response) {
    const { id, adotado, especie, idade, nome } = <tipoPet>req.body;
    const idNumber = Number(id);
    const idExiste = listaDePets.some((p) => p.id === idNumber);
    if (idExiste) {
      return res.status(409).json("id já existente, tente novamente com outro");
    }

    const novoPet: tipoPet = { id: idNumber, adotado, especie, idade, nome };
    listaDePets.push(novoPet);
    return res.status(201).json(novoPet);
  }

  listaPets(req: Request, res: Response) {
    if (listaDePets.length < 1) {
      return res.status(404).json("lista de pets vazia, crie um pet");
    }
    return res.status(200).json(listaDePets);
  }

  atualizarPets(req: Request, res: Response) {
    const id = Number(req.params.id);
    const index = listaDePets.findIndex((p) => p.id === id);

    if (index === -1) {
      return res.status(404).json("pet não encontrado");
    }

    const petAtualizado: tipoPet = { ...listaDePets[index], ...req.body, id };
    listaDePets[index] = petAtualizado;

    return res.status(200).json({
      mensagem: "pet atualizado com sucesso",
      petAtualizado: petAtualizado,
    });
  }

  deletarPet(req: Request, res: Response) {
    const { id } = req.params;
    const pet = listaDePets.find((p) => p.id == Number(id));
    if (!pet) {
      return res.status(404).json("pet não encontrado");
    }

    const index = listaDePets.indexOf(pet);
    listaDePets.splice(index, 1);
    return res
      .status(200)
      .json({ mensagem: "Pet deletado com sucesso", petDeletado: pet });
  }
}
