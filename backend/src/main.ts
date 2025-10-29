import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { join } from 'path';
import * as express from 'express';

async function bootstrap() {
  console.log('....')
  const app = await NestFactory.create(AppModule);

   app.enableCors({
    origin: 'http://localhost:4200', // autorise ton frontend Angular
    credentials: true, // si tu utilises des cookies ou headers d'auth
  });
  const config = new DocumentBuilder()
    .setTitle('API Scan Code QR')
    .setDescription('Documentation de l’API pour scanner les produits via QR Code')
    .setVersion('1.0')
    .addTag('produits')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }, 
      'access-token',
    )
    .build();
 
  const document = SwaggerModule.createDocument(app, config);
  console.log('....')
  SwaggerModule.setup('api', app, document); 
  app.use('/qrcodes', express.static(join(__dirname, '..', 'qrcodes')));
  await app.listen(3000);
 console.log(' Application démarrée sur http://localhost:3000/api');
  console.log(' Documentation Swagger sur http://localhost:3000/api');
}
bootstrap();
