import { NextFunction, Request, Response } from "express";
import * as yup from "yup";
import tratarErroValidacaoYup from "../../utils/trataValidacaoYup";
import EnderecoEntity from "../../entities/endereco.entity";
import { pt } from "yup-locale-pt";

yup.setLocale(pt);

const esquemaBodyEndereco: yup.ObjectSchema<Omit<EnderecoEntity, "id">> =
  yup.object({
    cidade: yup.string().defined().required(),
    estado: yup.string().defined().required(),
  });

const middlewaresValidadorBodyEndereco = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return tratarErroValidacaoYup(esquemaBodyEndereco, req, res, next);
};

export { middlewaresValidadorBodyEndereco };
