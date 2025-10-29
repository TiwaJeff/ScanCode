import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProduitsService } from './produit.service'; 
import { ProduitsController } from './produit.controller'; 
import { Produits } from './produit.entity'; 

@Module({
  imports: [TypeOrmModule.forFeature([Produits])],
  providers: [ProduitsService],
  controllers: [ProduitsController],
  exports: [ProduitsService], // Export if needed by other modules
})
export class ProduitsModule {}