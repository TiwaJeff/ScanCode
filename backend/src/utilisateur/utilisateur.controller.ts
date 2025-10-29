import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe, Put, UseGuards } from '@nestjs/common';
import { UtilisateurService } from './utilisateur.service';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto';
import { UpdateUtilisateurDto } from './dto/update-utilisateur.dto';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RolesGuard } from 'src/auth/roles.gaurd';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/roles.decorator';

@Controller('utilisateur')
export class UtilisateurController {
  constructor(private readonly utilisateurService: UtilisateurService) { }

  @Post()
  @ApiBearerAuth('access-token')
  @UsePipes(new ValidationPipe({ whitelist: true }))
  @ApiOperation({ summary: 'Créer une nouveau Utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Utilisateur a été créée avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Erreur survenu au niveau de la creation.',
  })
  async create(@Body() createUtilisateurDto: CreateUtilisateurDto) {
    return await this.utilisateurService.create(createUtilisateurDto);
  }



  @Get()

  @Roles('ADMIN')

  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Trouver la liste de tous les Produits' })
  @ApiResponse({ status: 200, description: 'Voici la liste les utilisateurs' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll() {
    return await this.utilisateurService.findAll();
  }

  @Get(':id')

  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Trouver un Utilisateur par ID' })
  @ApiResponse({ status: 200, description: 'Utilisateur trouvé.' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvée.' })
  async findOne(@Param('id') id: string) {
    return await this.utilisateurService.findOne(id);
  }

  @Put(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Mettre a jour un Utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Utilisatuer a été mis a jour avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Une erreur est survenu lors de la mise a jour de Utilisateur.',
  })
  async update(@Param('id') id: string, @Body() updateUtilisateurDto: UpdateUtilisateurDto) {
    return await this.utilisateurService.update(id, updateUtilisateurDto);
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Supprimer un Utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Utilisateur a été avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Une erreur est survenu lors de la suppression.',
  })
  async delete(@Param('id') id: string) {
    return await this.utilisateurService.delete(id);
  }
}
