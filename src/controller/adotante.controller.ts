import { Request, Response } from "express";
import AdotanteEntity from "../entities/adotante.entity";
import AdotanteRepository from "../repositories/adotanteRepository";
import EnderecoEntity from "../entities/endereco.entity";

export default class AdotanteController {
  constructor(private repository: AdotanteRepository) {}

  async criaAdotante(req: Request, res: Response) {
    try {
      const { nome, celular, endereco, foto, senha } = <AdotanteEntity>req.body;

      const novoAdotante = new AdotanteEntity(
        nome,
        senha,
        celular,
        foto,
        endereco,
      );

      await this.repository.criaAdotante(novoAdotante);
      return res.status(201).json(novoAdotante);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao criar o adotante" });
    }
  }

  async listaAdotante(req: Request, res: Response) {
    const listaDeAdotantes = await this.repository.listaAdotante();
    return res.status(200).json(listaDeAdotantes);
  }

  async atualizarAdotante(req: Request, res: Response) {
    const id = Number(req.params.id);
    const dados = <AdotanteEntity>req.body;

    try {
      const adotanteAtualizado = await this.repository.atualizarAdotante(
        dados,
        id,
      );

      return res.status(200).json({
        message: "adotante atualizado com sucesso",
        adotanteAtualizado,
      });
    } catch (error) {
      return res.status(404).json("adotante não encontrado");
    }
  }

  async atualizaEnderecoAdotante(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const adotanteDeletado = await this.repository.atualizaEnderecoAdotante(
        id,
        req.body as EnderecoEntity,
      );
      return res.status(200).json({
        message: "endereco do adotante alterado com sucesso",
        adotanteDeletado,
      });
    } catch (error) {
      return res.status(404).json("adotante não encontrado");
    }
  }

  async deletarAdotante(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const adotanteDeletado = await this.repository.deletarAdotante(id);
      return res.status(200).json({
        message: "adotante deletado com sucesso",
        adotanteDeletado,
      });
    } catch (error) {
      return res.status(404).json("adotante não encontrado");
    }
  }
}
