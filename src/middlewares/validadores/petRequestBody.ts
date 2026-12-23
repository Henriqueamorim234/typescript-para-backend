import { NextFunction, Request, Response } from "express";
import { TiposRequestBodyPet } from "../../types/tiposPets";
import * as yup from "yup";
import tratarErroValidacaoYup from "../../utils/trataValidacaoYup";
import { pt } from "yup-locale-pt";
import EnumEspecie from "../../enum/enumEspecie";
import EnumPort from "../../enum/enumPortEspecie";

yup.setLocale(pt);

const esquemaBodyPet: yup.ObjectSchema<Omit<TiposRequestBodyPet, "adotante" | "abrigo">> =
  yup.object({
    nome: yup.string().defined().required(),
    especie: yup
      .string()
      .oneOf(Object.values(EnumEspecie))
      .defined()
      .required(),
    porte: yup.string().oneOf(Object.values(EnumPort)).optional(),
    dataDeNascimento: yup.date().defined().required(),
    adotado: yup.boolean().defined().required(),
  });
const middlewaresValidadorBodyPet = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  return tratarErroValidacaoYup(esquemaBodyPet, req, res, next);
};

export { middlewaresValidadorBodyPet };
