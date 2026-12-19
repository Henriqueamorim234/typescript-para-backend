import PetEntity from "../../entities/pet.entity";
import AdotanteEntity from "../../entities/adotante.entity";
import EnumPort from "../../enum/enumPortEspecie";

export default interface InterfacePetsRepository {
  criaPet(pet: PetEntity): Promise<PetEntity>;
  listaPets(): Array<PetEntity> | Promise<PetEntity[]>;
  atualizarPets(pet: PetEntity, id: number): Promise<PetEntity | null>;
  deletarPet(id: number): Promise<PetEntity | null>;
  adotarPet(idPet: number, idAdotante: number): Promise<AdotanteEntity | null>;
  buscaPetPeloPort(porte: EnumPort): Promise<PetEntity[] | null>;
  buscaPetPorCampoGenerico<Tipo extends keyof PetEntity>(
    campo: Tipo,
    valor: PetEntity[Tipo],
  ): Promise<PetEntity[] | null>;
}
