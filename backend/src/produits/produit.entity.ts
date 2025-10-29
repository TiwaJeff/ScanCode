import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { MinLength } from 'class-validator';

@Entity()
export class Produits {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    @MinLength(2)
    nom: string;

    @Column('decimal', { precision: 10, scale: 2 })
    prix: number;

    @Column({ nullable: false })
    codeBarre: string;

    @Column({nullable: false})
    qrCodePath: string;
}