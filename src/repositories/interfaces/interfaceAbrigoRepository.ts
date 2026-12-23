import AbrigoEntity from "../../entities/abrigo.entity";
import EnderecoEntity from "../../entities/endereco.entity";

export default interface interfaceAbrigoRepository {
  criaAbrigo(abrigo: AbrigoEntity): void | Promise<void>;
  listaAbrigos(): Array<AbrigoEntity> | Promise<AbrigoEntity[]>;
  atualizarAbrigo(abrigo: AbrigoEntity, id: number): Promise<AbrigoEntity>;
  deletarAbrigo(id: number): Promise<AbrigoEntity>;
  atualizaEnderecoAbrigo(
    idAbrigo: number,
    endereco: EnderecoEntity,
  ): Promise<AbrigoEntity>;
}
