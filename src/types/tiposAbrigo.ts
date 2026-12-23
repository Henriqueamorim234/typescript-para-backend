import AbrigoEntity from "../entities/abrigo.entity";

type TiposRequestBodyAbrigo = Omit<AbrigoEntity, "id">;
type TiposRequestParamsAbrigo = { id?: string };
type DadosAbrigo = Pick<AbrigoEntity, "id" | "nome" | "email" | "celular"> &
  Partial<Pick<AbrigoEntity, "endereco">>;
type TiposResposnseBodyAbrigo = {
  data?: DadosAbrigo | DadosAbrigo[];
  message?: unknown;
};

export {
  TiposRequestBodyAbrigo,
  TiposRequestParamsAbrigo,
  TiposResposnseBodyAbrigo,
};
