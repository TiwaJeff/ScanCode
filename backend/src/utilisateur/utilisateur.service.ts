import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import { UpdateUtilisateurDto } from './dto/update-utilisateur.dto';
import { Utilisateur } from './utilisateur.entity'; 
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'

@Injectable()
export class UtilisateurService {
  constructor(
    @InjectRepository(Utilisateur)
     private utilisateurRepository:Repository<Utilisateur>,
  ){}

  async create(dto: CreateUtilisateurDto){
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const entity= this.utilisateurRepository.create({
      ...dto, 
      password: hashedPassword,
     })
    return await this.utilisateurRepository.save(entity);
  }

  async findAll(): Promise<Utilisateur[]> {
    return await this.utilisateurRepository.find();
  }

  async findOne(id: string): Promise<Utilisateur> {
    const utilisateur= await this.utilisateurRepository.findOneBy({id});
    if (!utilisateur) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvée.`);
    }
    return utilisateur;
  }

  async update(id: string, dto: UpdateUtilisateurDto): Promise<Utilisateur> {
    const utilisateur= await this.utilisateurRepository.preload({
      id,
      ...dto
    });
    if(!utilisateur){
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvée.`);
    }
    return await this.utilisateurRepository.save(utilisateur);
  }

  async delete(id: string) {
    return await this.utilisateurRepository.delete(id);
  }

  async findByEmail(email: string): Promise<Utilisateur | null> {
    return this.utilisateurRepository.findOne({ where: { email } });
  }
}
