import { NextFunction, Request, Response } from "express";
import { TiposRequestBodyAdotante } from "../../types/tiposAdotante";
import * as yup from "yup";

const esquemaBodyAdotante: yup.ObjectSchema<
  Omit<TiposRequestBodyAdotante, "endereco">
> = yup.object({
  nome: yup.string().defined().required(),
  celular: yup.string().defined().required(),
  senha: yup.string().defined().required().min(6),
  foto: yup.string().optional(),
});

const middlewaresValidadorBodyAdotante = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let bodyValidador: TiposRequestBodyAdotante;
  try {
    bodyValidador = await esquemaBodyAdotante.validate(req.body, {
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

export { middlewaresValidadorBodyAdotante };
