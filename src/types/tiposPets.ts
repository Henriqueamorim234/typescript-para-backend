import EnumEspecie from "../enum/enumEspecie";

type tipoPet = {
  id: number;
  nome: string;
  especie: EnumEspecie;
  adotado: Boolean;
  dataDeNascimento: Date;
};

export default tipoPet;
