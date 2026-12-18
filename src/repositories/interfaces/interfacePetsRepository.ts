import PetEntity from "../../entities/pet.entity";

export default interface InterfacePetsRepository {
  criaPet(pet: PetEntity): Promise<PetEntity>;
  listaPets(): Array<PetEntity> | Promise<PetEntity[]>;
  atualizarPets(pet: PetEntity, id: number): Promise<PetEntity | null>;
  deletarPet(id: number): Promise<PetEntity | null>;
}
