import EnumEspecie from "../enum/enumEspecie";

type tipoPet = {
  id: number;
  nome: string;
  especie: EnumEspecie;
  adotado: boolean;
  dataDeNacimento: Date;
};

export default tipoPet;
