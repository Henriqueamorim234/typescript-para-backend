import AdotanteEntity from "../../entities/adotante.entity";

export default interface interfaceAdotanteRepository {
  criaAdotante(adotante: AdotanteEntity): void | Promise<void>;
  listaAdotante(): Array<AdotanteEntity> | Promise<AdotanteEntity[]>;
  atualizarAdotante(
    adotante: AdotanteEntity,
    id: number,
  ): Promise<AdotanteEntity | null>;
  deletarAdotante(id: number): Promise<AdotanteEntity | null>;
}
