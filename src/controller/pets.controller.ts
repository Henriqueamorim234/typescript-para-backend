import { Request, Response } from "express";
import tipoPet from "../types/tiposPets.js";
import EnumEspecie from "../enum/enumEspecie.js";

let listaDePets: tipoPet[] = [];

let id = 0;
function geraId() {
  id = id + 1;
  return id;
}

export default class PetsController {
  criaPet(req: Request, res: Response) {
    const { adotado, especie, dataDeNacimento, nome } = <tipoPet>req.body;

    if (!Object.values(EnumEspecie).includes(especie)) {
      return res.status(400).json({ error: "especie invalida" });
    }
    const novoPet: tipoPet = {
      id: geraId(),
      adotado,
      especie,
      dataDeNacimento,
      nome,
    };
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
