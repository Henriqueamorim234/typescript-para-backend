import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import EnumEspecie from "../enum/enumEspecie.js";
import AdotanteEntity from "./adotante.entity.js";
import EnumPort from "../enum/enumPortEspecie.js";

@Entity()
export default class PetEntity {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column()
  nome: string;
  @Column()
  especie: EnumEspecie;
  @Column({ nullable: true })
  porte?: EnumPort;
  @Column()
  dataDeNascimento: Date;
  @Column()
  adotado: Boolean;
  @ManyToOne(() => AdotanteEntity, (adotante) => adotante.pets)
  adotante!: AdotanteEntity;

  constructor(
    nome: string,
    especie: EnumEspecie,
    dataDeNascimento: Date,
    adotado: Boolean,
    porte?: EnumPort,
  ) {
    this.adotado = adotado;
    this.dataDeNascimento = dataDeNascimento;
    this.especie = especie;
    this.porte = porte;
    this.nome = nome;
  }
}
