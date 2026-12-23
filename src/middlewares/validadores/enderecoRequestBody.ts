import { NextFunction, Request, Response } from "express";
import * as yup from "yup";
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
  let bodyValidador: Omit<EnderecoEntity, "id">;
  try {
    bodyValidador = await esquemaBodyEndereco.validate(req.body, {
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

export { middlewaresValidadorBodyEndereco };
