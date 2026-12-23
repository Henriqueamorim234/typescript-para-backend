import { Request, Response } from "express";
import AbrigoEntity from "../entities/abrigo.entity";
import AbrigoRepository from "../repositories/abrigoRepository";
import EnderecoEntity from "../entities/endereco.entity";
import {
  TiposRequestBodyAbrigo,
  TiposRequestParamsAbrigo,
  TiposResposnseBodyAbrigo,
} from "../types/tiposAbrigo";
import { EnumHttpStatusCode } from "../enum/enumHttpStatusCode";

export default class AbrigoController {
  constructor(private repository: AbrigoRepository) {}

  async criaAbrigo(
    req: Request<TiposRequestParamsAbrigo, {}, TiposRequestBodyAbrigo>,
    res: Response<TiposResposnseBodyAbrigo>,
  ) {
    const { nome, celular, email, endereco, senha } = <AbrigoEntity>req.body;

    const novoAbrigo = new AbrigoEntity(
      endereco,
      nome,
      email,
      senha,
      celular,
    );

    await this.repository.criaAbrigo(novoAbrigo);
    return res
      .status(EnumHttpStatusCode.CREATED)
      .json({ data: { id: novoAbrigo.id, nome, email, celular, endereco } });
  }

  async listaAbrigos(
    req: Request<TiposRequestParamsAbrigo, {}, TiposRequestBodyAbrigo>,
    res: Response<TiposResposnseBodyAbrigo>,
  ) {
    const listaDeAbrigos = await this.repository.listaAbrigos();
    const data = listaDeAbrigos.map((a) => {
      return {
        id: a.id,
        nome: a.nome,
        email: a.email,
        celular: a.celular,
        endereco: a.endereco !== null ? a.endereco : undefined,
      };
    });
    return res.status(EnumHttpStatusCode.OK).json({ data });
  }

  async atualizarAbrigo(
    req: Request<TiposRequestParamsAbrigo, {}, TiposRequestBodyAbrigo>,
    res: Response<TiposResposnseBodyAbrigo>,
  ) {
    const id = Number(req.params.id);
    const dados = <AbrigoEntity>req.body;

    const abrigoAtualizado = await this.repository.atualizarAbrigo(
      dados,
      id,
    );

    return res.status(EnumHttpStatusCode.OK).json({
      message: "abrigo atualizado com sucesso",
      data: {
        id: abrigoAtualizado.id,
        nome: abrigoAtualizado.nome,
        email: abrigoAtualizado.email,
        celular: abrigoAtualizado.celular,
      },
    });
  }

  async atualizaEnderecoAbrigo(
    req: Request<TiposRequestParamsAbrigo, {}, EnderecoEntity>,
    res: Response<TiposResposnseBodyAbrigo>,
  ) {
    const id = Number(req.params.id);

    const abrigoAtualizado = await this.repository.atualizaEnderecoAbrigo(
      id,
      req.body,
    );

    return res.status(EnumHttpStatusCode.OK).json({
      message: "endereco do abrigo alterado com sucesso",
      data: {
        id: abrigoAtualizado.id,
        nome: abrigoAtualizado.nome,
        email: abrigoAtualizado.email,
        celular: abrigoAtualizado.celular,
        endereco:
          abrigoAtualizado.endereco !== null
            ? abrigoAtualizado.endereco
            : undefined,
      },
    });
  }

  async deletarAbrigo(
    req: Request<TiposRequestParamsAbrigo, {}, TiposRequestBodyAbrigo>,
    res: Response<TiposResposnseBodyAbrigo>,
  ) {
    const id = Number(req.params.id);

    const abrigoDeletado = await this.repository.deletarAbrigo(id);

    return res.status(EnumHttpStatusCode.OK).json({
      message: "abrigo deletado com sucesso",
      data: {
        id: abrigoDeletado.id,
        nome: abrigoDeletado.nome,
        email: abrigoDeletado.email,
        celular: abrigoDeletado.celular,
      },
    });
  }
}
