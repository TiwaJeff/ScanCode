import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Produits } from './produit.entity';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { CreateProduitDto, UpdateProduitDto } from './produit.dto';
import * as QRCode from 'qrcode';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ProduitsService {
    constructor(
        @InjectRepository(Produits)
        private readonly produitRepository: Repository<Produits>
    ) { }

    async create(dto: CreateProduitDto) {
        const existing = await this.produitRepository.findOneBy({ codeBarre: dto.codeBarre });
        if (existing) {
            throw new ConflictException('Ce code-barres existe déjà');
        }
        const qrData = dto.codeBarre ?? uuidv4();
        const filename = dto.nom;
        const savedPath = await this.generateAndSaveQRCode(qrData, filename);
        const entity = this.produitRepository.create({
            ...dto,
            codeBarre: qrData,
            qrCodePath: savedPath
        });
        return this.produitRepository.save(entity);
    }

    async generateAndSaveQRCode(data: string, filename: string): Promise<string> {
        try {
            const outputDir = path.join(__dirname, '..', '..', 'qrcodes');

            if (!fs.existsSync(outputDir)) {
                fs.mkdirSync(outputDir, { recursive: true });
            }

            const filePath = path.join(outputDir, `${filename}.png`);

            await QRCode.toFile(filePath, data, {
                type: 'png',
                width: 300,
                errorCorrectionLevel: 'H',
            });

            return filePath;
        } catch (error) {
            throw new Error(`Erreur lors de la génération du QR code : ${error.message}`);
        }
    }

    async update(id: string, data: UpdateProduitDto): Promise<Produits> {
        const qrData = data.codeBarre ?? uuidv4();
        const filename = data.nom;
        const produit = await this.produitRepository.preload({
            id,
            ...data,
            codeBarre: qrData,
            
        });
        if (!produit) {
            throw new NotFoundException(`Produit avec l'id ${id} introuvable`);
        }

        return this.produitRepository.save(produit);
    }

    async findAll() {
        return await this.produitRepository.find();
    }

    async findOne(id: string) {
        return await this.produitRepository.findOneBy({ id });
    }

    async delete(id: string) {
        return await this.produitRepository.delete(id);
    }

    async findByCode(code: string): Promise<Produits | null> {
        return await this.produitRepository.findOne({ where: { codeBarre: code } });
    }


}