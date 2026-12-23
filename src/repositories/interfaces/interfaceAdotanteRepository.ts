import AdotanteEntity from "../../entities/adotante.entity";
import EnderecoEntity from "../../entities/endereco.entity";

export default interface interfaceAdotanteRepository {
  criaAdotante(adotante: AdotanteEntity): void | Promise<void>;
  listaAdotante(): Array<AdotanteEntity> | Promise<AdotanteEntity[]>;
  atualizarAdotante(
    adotante: AdotanteEntity,
    id: number,
  ): Promise<AdotanteEntity>;
  deletarAdotante(id: number): Promise<AdotanteEntity>;
  atualizaEnderecoAdotante(
    idAdotante: number,
    endereco: EnderecoEntity,
  ): Promise<AdotanteEntity>;
}
