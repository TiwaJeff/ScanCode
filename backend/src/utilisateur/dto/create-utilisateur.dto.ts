import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID, MinLength } from "class-validator";
import { Role, Sexe } from "../utilisateur.entity"; 

export class CreateUtilisateurDto {
    @ApiProperty({ description: 'Mike' })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    nom: string;

    @ApiProperty({ description: 'James' })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    prenom: string;

    @ApiProperty({ description: 'HOMME' })
    sexe: Sexe;

    @ApiProperty({ description: 'ADMIN ou USER' })
    @IsEnum(Role)
    role: Role;

    @ApiProperty({ description: 'mike@gmail.com' })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    email: string;

    @ApiProperty({ description: 'h2n44is23' })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    password: string;

}

export class findAllUtilisateurDto {
    @IsOptional()
    @IsString()
    search?: string
}

export class findOneUtilisateurDto {
    @IsUUID()
    @IsString()
    id: string
}

export class deleteUtilisateurDto {
    @IsUUID()
    @IsString()
    id: string
}
