import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Utilisateur } from './utilisateur.entity';  

@Injectable()
export class UtilisateurRepository {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly utilisateurRepository: Repository<Utilisateur>,
  ) {}

  async create(utilisateurData: Partial<Utilisateur>): Promise<Utilisateur> {
    const utilisateur = this.utilisateurRepository.create(utilisateurData);
    return await this.utilisateurRepository.save(utilisateur);
  }

  async findAll(): Promise<Utilisateur[]> {
    return await this.utilisateurRepository.find();
  }

  async findOne(id: string): Promise<Utilisateur | null> {
    return await this.utilisateurRepository.findOne({ where: { id: id } });
  }

  async update(id: string, utilisateurData: Partial<Utilisateur>): Promise<Utilisateur | null> {
    const utilisateur = await this.findOne(id);
    if (!utilisateur) return null;
    Object.assign(utilisateur, utilisateurData);
    return await this.utilisateurRepository.save(utilisateur);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.utilisateurRepository.delete(id);
    return ( result.affected??0 ) > 0;
  }
}