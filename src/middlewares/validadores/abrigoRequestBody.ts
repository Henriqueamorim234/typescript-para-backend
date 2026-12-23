import { NextFunction, Request, Response } from "express";
import { TiposRequestBodyAbrigo } from "../../types/tiposAbrigo";
import * as yup from "yup";
import tratarErroValidacaoYup from "../../utils/trataValidacaoYup";
import { pt } from "yup-locale-pt";

yup.setLocale(pt);

const esquemaBodyAbrigo: yup.ObjectSchema<
  Omit<TiposRequestBodyAbrigo, "endereco">
> = yup.object({
  nome: yup.string().defined().required(),
  email: yup.string().defined().required().email(),
  celular: yup
    .string()
    .defined()
    .required()
    .matches(
      /^(\(?[0-9]{2}\)?)? ?([0-9]{4,5})-?([0-9]{4})$/gm,
      "celular invalido",
    ),
  senha: yup
    .string()
    .defined()
    .required()
    .min(6)
    .matches(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/gm,
      "senha invalida",
    ),
});

const middlewaresValidadorBodyAbrigo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return tratarErroValidacaoYup(esquemaBodyAbrigo, req, res, next);
};

export { middlewaresValidadorBodyAbrigo };
