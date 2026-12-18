import AdotanteEntity from "../../entities/adotante.entity";

export default interface interfaceAdotanteRepository {
  criaAdotante(adotante: AdotanteEntity): void | Promise<void>;
}
