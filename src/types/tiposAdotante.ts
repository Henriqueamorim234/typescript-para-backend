import AdotanteEntity from "../entities/adotante.entity";

type TiposRequestBodyAdotante = Omit<AdotanteEntity, "id" | "pets">;
type TiposRequestParamsAdotante = { id?: string };
type TiposResposnseBodyAdotante = {
  data?:
    | Pick<AdotanteEntity, "id" | "nome" | "celular" | "endereco">
    | Pick<AdotanteEntity, "id" | "nome" | "celular" | "endereco">[];
  error?: unknown;
  message?: unknown;
};

export {
  TiposRequestBodyAdotante,
  TiposRequestParamsAdotante,
  TiposResposnseBodyAdotante,
};
