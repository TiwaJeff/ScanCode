import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { Produits } from "./produit.entity";

@Injectable()
export class produitRepository{

    constructor(
        @InjectRepository(Produits)
        private readonly produitRepository: Repository<Produits>,
    ){}

    async create(produitsData: Partial<Produits>): Promise<Produits> {
    const produit = this.produitRepository.create(produitsData);
    return await this.produitRepository.save(produit);
  }

  async findAll(): Promise<Produits[]>{
     return await this.produitRepository.find();
  }

  async findOne(id: string): Promise<Produits | null>{
    return await this.produitRepository.findOne({ where: { id: id } });
  }

  async update(id: string, produitsData: Partial<Produits>): Promise<Produits | null>{
    const produit = await this.findOne(id);
    if (!produit) return null;
    Object.assign(produit, produitsData);
    return await this.produitRepository.save(produit);
  }

  async delete(id: string): Promise<Boolean>{
   const result = await this.produitRepository.delete(id);
    return ( result.affected??0 ) > 0;
  }
}