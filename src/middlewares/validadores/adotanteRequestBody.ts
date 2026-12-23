import { NextFunction, Request, Response } from "express";
import { TiposRequestBodyAdotante } from "../../types/tiposAdotante";
import * as yup from "yup";
import tratarErroValidacaoYup from "../../utils/trataValidacaoYup";
import { pt } from "yup-locale-pt";

yup.setLocale(pt);

const esquemaBodyAdotante: yup.ObjectSchema<
  Omit<TiposRequestBodyAdotante, "endereco">
> = yup.object({
  nome: yup.string().defined().required(),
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
  foto: yup.string().optional(),
});

const middlewaresValidadorBodyAdotante = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return tratarErroValidacaoYup(esquemaBodyAdotante, req, res, next);
};

export { middlewaresValidadorBodyAdotante };
