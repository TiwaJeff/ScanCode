import { IsNotEmpty, IsString, IsUUID, MinLength } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum Sexe {
    HOMME = 'HOMME',
    FEMME = 'FEMME'
}

export enum Role {
    ADMIN = 'ADMIN',
    USER = 'USER'
}

@Entity()
export class Utilisateur {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    @IsString()
    @MinLength(2)
    nom: string;

    @Column()
    @IsString()
    @MinLength(2)
    prenom: string;

    @Column({ type: 'enum', enum: Sexe, default: Sexe.HOMME })
    sexe: Sexe;

    @Column({ type: 'varchar', length: 200, unique: true })
    @IsNotEmpty()
    email: string;

    @Column({ type: 'varchar', length: 200, unique: false })
    @IsNotEmpty()
    password: string;

    @Column({ type: 'enum', enum: Role, default: Role.ADMIN })
    role: Role;

}
