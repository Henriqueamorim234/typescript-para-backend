import { NextFunction, Request, Response } from "express";
import * as yup from "yup";

const tratarErroValidacaoYup = async (
  esquema: yup.Schema,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await esquema.validate(req.body, { abortEarly: false });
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

export default tratarErroValidacaoYup;
