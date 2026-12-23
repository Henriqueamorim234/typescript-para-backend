import AdotanteEntity from "../entities/adotante.entity";

type TiposRequestBodyAdotante = Omit<AdotanteEntity, "id" | "pets">;
type TiposRequestParamsAdotante = { id?: string };
type TiposResposnseBodyAdotante = {
  data?:
    | Pick<AdotanteEntity, "id" | "nome" | "celular">
    | Pick<AdotanteEntity, "id" | "nome" | "celular">[];
  error?: unknown;
  message?: unknown;
};

export {
  TiposRequestBodyAdotante,
  TiposRequestParamsAdotante,
  TiposResposnseBodyAdotante,
};
