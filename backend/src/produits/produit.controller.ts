import { Controller, Post, Get, Put, Delete, Body, UsePipes, ValidationPipe, Param, UseGuards, NotFoundException } from '@nestjs/common';
import { ProduitsService } from './produit.service';
import { CreateProduitDto, UpdateProduitDto, deleteProduitDto } from './produit.dto';
import { ApiBody, ApiParam, ApiResponse, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Produits } from './produit.entity';
import { JwtAuthGuard } from 'src/auth/jwt.gaurd';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/utilisateur/utilisateur.entity';
import { RolesGuard } from 'src/auth/roles.gaurd';

@Controller('produits')
export class ProduitsController {
    constructor(private readonly produitsService: ProduitsService) { }

    @Post()
    
    @Roles(Role.ADMIN)
    @UsePipes(new ValidationPipe({ whitelist: true }))
    @ApiOperation({ summary: 'Créer une nouveau Produit' })
    @ApiResponse({
        status: 200,
        description: 'Le produit a été créée avec succès.',
    })
    @ApiResponse({
        status: 404,
        description: 'Erreur survenu au niveau de la creation.',
    })
    create(@Body() dto: CreateProduitDto) {
        return this.produitsService.create(dto);
    }

    @Get()
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Trouver la liste de tous les Produits' })
    @ApiResponse({ status: 200, description: 'Voici la liste des Produits disponible' })
    @ApiResponse({ status: 404, description: 'Aucune liste des Produits trouver' })
    async findAll(): Promise<Produits[]> {
        return await this.produitsService.findAll();
    }

    @Put(':id')
    @ApiOperation({ summary: 'Mettre a jour un Produit' })
    @ApiResponse({
        status: 200,
        description: 'Le produit a été mis a jour avec succès.',
    })
    @ApiResponse({
        status: 404,
        description: 'Une erreur est survenu lors de la mise a jour du produit.',
    })
    async update(@Param('id') id: string, @Body() dto: UpdateProduitDto) {
        return await this.produitsService.update(id, dto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Trouver un produit par ID' })
    @ApiResponse({ status: 200, description: 'Produit trouvé.' })
    @ApiResponse({ status: 404, description: 'Produit non trouvée.' })
    async findOne(@Param('id') id: string) {
        return await this.produitsService.findOne(id);
    }


    @Get('codBar/:code')
    @ApiOperation({ summary: 'Récupérer un produit par son code-barres' })
    async getProduitByCode(@Param('code') code: string) {
        const produit = await this.produitsService.findByCode(code);
        if (!produit) {
           
            throw new NotFoundException('Produit non trouvé');
        }
        return produit;
    }


    @Delete(':id')
    @ApiOperation({ summary: 'Supprimer un Produit' })
    @ApiResponse({
        status: 200,
        description: 'Le produit a été supprimer avec succès.',
    })
    @ApiResponse({
        status: 404,
        description: 'Une erreur survenu au niveau de la suppression du produit.'
    })
    async delete(@Param('id') id: string) {
        return await this.produitsService.delete(id);
    }
}