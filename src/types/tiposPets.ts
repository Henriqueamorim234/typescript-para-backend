import PetEntity from "../entities/pet.entity";

type TiposRequestBodyPet = Omit<PetEntity, "id">;
type TiposRequestParamsPet = {
  id?: string;
  petId?: string;
  idAdotante?: string;
};
type TiposResposnseBodyPet = {
  data?:
    | Pick<PetEntity, "id" | "nome" | "especie" | "porte">
    | Pick<PetEntity, "id" | "nome" | "especie" | "porte">[];
  error?: unknown;
  message?: unknown;
};

export { TiposRequestBodyPet, TiposRequestParamsPet, TiposResposnseBodyPet };
