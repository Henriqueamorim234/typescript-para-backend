import { NextFunction, Request, Response } from "express";
import { TiposRequestBodyPet } from "../../types/tiposPets";
import * as yup from "yup";
import { pt } from "yup-locale-pt";
import EnumEspecie from "../../enum/enumEspecie";
import EnumPort from "../../enum/enumPortEspecie";

yup.setLocale(pt);

const esquemaBodyPet: yup.ObjectSchema<Omit<TiposRequestBodyPet, "adotante">> =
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
  let bodyValidador: Omit<TiposRequestBodyPet, "adotante">;
  try {
    bodyValidador = await esquemaBodyPet.validate(req.body, {
      abortEarly: false,
    });
    return next();
  } catch (error) {
    const yupErros = error as yup.ValidationError;

    const validationError: Record<string, string> = {};
    yupErros.inner.forEach((e) => {
      if (!e.path) return;
      validationError[e.path] = e.message;
    });

    return res.status(400).json({ error: validationError });
  }
};

export { middlewaresValidadorBodyPet };
