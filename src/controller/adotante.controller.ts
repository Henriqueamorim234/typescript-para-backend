import { Request, Response } from "express";
import AdotanteEntity from "../entities/adotante.entity";
import AdotanteRepository from "../repositories/adotanteRepository";
import EnderecoEntity from "../entities/endereco.entity";
import {
  TiposRequestBodyAdotante,
  TiposRequestParamsAdotante,
  TiposResposnseBodyAdotante,
} from "../types/tiposAdotante";
import { EnumHttpStatusCode } from "../enum/enumHttpStatusCode";

export default class AdotanteController {
  constructor(private repository: AdotanteRepository) {}

  async criaAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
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
      .status(EnumHttpStatusCode.CREATED)
      .json({ data: { id: novoAdotante.id, nome, celular, endereco } });
  }

  async listaAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    const listaDeAdotantes = await this.repository.listaAdotante();
    const data = listaDeAdotantes.map((a) => {
      return {
        id: a.id,
        nome: a.nome,
        celular: a.celular,
        endereco: a.endereco !== null ? a.endereco : undefined,
      };
    });
    return res.status(EnumHttpStatusCode.OK).json({ data });
  }

  async atualizarAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    const id = Number(req.params.id);
    const dados = <AdotanteEntity>req.body;

    const adotanteAtualizado = await this.repository.atualizarAdotante(
      dados,
      id,
    );

    return res.status(EnumHttpStatusCode.OK).json({
      message: "adotante atualizado com sucesso",
      data: {
        id: adotanteAtualizado.id,
        nome: adotanteAtualizado.nome,
        celular: adotanteAtualizado.celular,
      },
    });
  }

  async atualizaEnderecoAdotante(
    req: Request<TiposRequestParamsAdotante, {}, EnderecoEntity>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    const id = Number(req.params.id);

    const adotanteAtualizado = await this.repository.atualizaEnderecoAdotante(
      id,
      req.body,
    );

    return res.status(EnumHttpStatusCode.OK).json({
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
  }

  async deletarAdotante(
    req: Request<TiposRequestParamsAdotante, {}, TiposRequestBodyAdotante>,
    res: Response<TiposResposnseBodyAdotante>,
  ) {
    const id = Number(req.params.id);

    const adotanteDeletado = await this.repository.deletarAdotante(id);

    return res.status(EnumHttpStatusCode.OK).json({
      message: "adotante deletado com sucesso",
      data: {
        id: adotanteDeletado.id,
        nome: adotanteDeletado.nome,
        celular: adotanteDeletado.celular,
      },
    });
  }
}
