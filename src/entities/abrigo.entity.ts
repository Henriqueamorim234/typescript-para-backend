import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { criaSenhaCriptografada } from "../utils/senhaCriptografada";
import EnderecoEntity from "./endereco.entity";

@Entity()
export default class AbrigoEntity {
  @PrimaryGeneratedColumn()
  id?: number;
  @OneToOne(() => EnderecoEntity, {
    nullable: true,
    cascade: true,
    eager: true,
  })
  @JoinColumn()
  endereco: EnderecoEntity;
  @Column()
  nome: string;
  @Column()
  email: string;
  @Column()
  senha: string;
  @Column({ unique: true })
  celular: string;

  constructor(
    endereco: EnderecoEntity,
    nome: string,
    email: string,
    senha: string,
    celular: string,
  ) {
    this.endereco = endereco;
    this.nome = nome;
    this.email = email;
    this.senha = senha;
    this.celular = celular;
  }

  @BeforeInsert()
  @BeforeUpdate()
  private async criptografaSenha(senha: string) {
    this.senha = criaSenhaCriptografada(this.senha);
  }
}
