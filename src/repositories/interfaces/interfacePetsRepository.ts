import PetEntity from "../../entities/pet.entity";
import AdotanteEntity from "../../entities/adotante.entity";
import EnumPort from "../../enum/enumPortEspecie";

export default interface InterfacePetsRepository {
  criaPet(pet: PetEntity): Promise<PetEntity>;
  listaPets(): Array<PetEntity> | Promise<PetEntity[]>;
  atualizarPets(pet: PetEntity, id: number): Promise<PetEntity>;
  deletarPet(id: number): Promise<PetEntity>;
  adotarPet(idPet: number, idAdotante: number): Promise<AdotanteEntity>;
  buscaPetPeloPort(porte: EnumPort): Promise<PetEntity[]>;
  buscaPetPorCampoGenerico<Tipo extends keyof PetEntity>(
    campo: Tipo,
    valor: PetEntity[Tipo],
  ): Promise<PetEntity[]>;
}
