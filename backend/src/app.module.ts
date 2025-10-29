import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProduitsModule } from './produits/produits.module'; 
import { Produits } from './produits/produit.entity'; 
import { UtilisateurModule } from './utilisateur/utilisateur.module';
import { Utilisateur } from './utilisateur/utilisateur.entity';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true,  envFilePath: '.env' }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',         
      port: 3306,                
      username: 'root',      
      password: '',       
      database: 'scanCodeQR',  
      entities: [Produits, Utilisateur],       
      synchronize: true,        
    }),
    ProduitsModule,
    UtilisateurModule,
    AuthModule,              
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}