import { Request, Response } from "express";
import AdotanteEntity from "../entities/adotante.entity";
import AdotanteRepository from "../repositories/adotanteRepository";
import EnderecoEntity from "../entities/endereco.entity";
import {
  TiposRequestBodyAdotante,
  TiposRequestParamsAdotante,
  TiposResposnseBodyAdotante,
} from "../types/tiposAdotante";

export default class AdotanteController {
  constructor(private repository: AdotanteRepository) {}

  async criaAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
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
      return res
        .status(201)
        .json({ data: { id: novoAdotante.id, nome, celular, endereco } });
    } catch (error) {}
  }

  async listaAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    try {
      const listaDeAdotantes = await this.repository.listaAdotante();
      const data = listaDeAdotantes.map((a) => {
        return {
          id: a.id,
          nome: a.nome,
          celular: a.celular,
          endereco: a.endereco !== null ? a.endereco : undefined,
        };
      });
      return res.status(200).json({ data });
    } catch (error) {
      return res.status(404).json({ error: "erro interno do servidor " });
    }
  }

  async atualizarAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    const id = Number(req.params.id);
    const dados = <AdotanteEntity>req.body;

    try {
      const adotanteAtualizado = await this.repository.atualizarAdotante(
        dados,
        id,
      );

      if (!adotanteAtualizado) {
        throw new Error();
      }

      return res.status(200).json({
        message: "adotante atualizado com sucesso",
        data: {
          id: adotanteAtualizado?.id,
          nome: adotanteAtualizado.nome,
          celular: adotanteAtualizado.celular,
        },
      });
    } catch (error) {
      return res.status(404).json({ error: "erro interno do servidor " });
    }
  }

  async atualizaEnderecoAdotante(
    req: Request<TiposRequestParamsAdotante, {}, EnderecoEntity>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    try {
      const id = Number(req.params.id);

      const adotanteAtualizado = await this.repository.atualizaEnderecoAdotante(
        id,
        req.body,
      );

      if (!adotanteAtualizado) {
        throw new Error();
      }

      return res.status(200).json({
        message: "endereco do adotante alterado com sucesso",
        data: {
          id: adotanteAtualizado.id,
          nome: adotanteAtualizado.nome,
          celular: adotanteAtualizado.celular,
          endereco:
            adotanteAtualizado.endereco !== null
              ? adotanteAtualizado.endereco
              : undefined,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: "erro interno do servidor " });
    }
  }

  async deletarAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    try {
      const id = Number(req.params.id);

      const adotanteDeletado = await this.repository.deletarAdotante(id);

      if (!adotanteDeletado) {
        throw new Error();
      }
      return res.status(200).json({
        message: "adotante deletado com sucesso",
        data: {
          id: adotanteDeletado.id,
          nome: adotanteDeletado.nome,
          celular: adotanteDeletado.celular,
        },
      });
    } catch (error) {
      return res.status(404).json({ error: "erro interno do servidor " });
    }
  }
}
