import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, MinLength } from "class-validator";
import { ApiProperty, PartialType } from "@nestjs/swagger";

export class CreateProduitDto {

  @ApiProperty({ description:'sac du riz'})
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    nom: string;

    @ApiProperty({description:'1200'})
    @IsNumber()
    prix: number;

    @ApiProperty({description:'scanner le code QR du produit'})
    @IsString()
    @IsNotEmpty()
    codeBarre: string;
}

export class UpdateProduitDto extends PartialType(CreateProduitDto) { }

export class findAllProduitDto {
    @IsOptional()
    @IsString()
    search?: string
}

export class findOneProduitDto {
    @IsUUID()
    @IsString()
    id: string
}

export class deleteProduitDto {
    @IsUUID()
    @IsString()
    id: string
}
