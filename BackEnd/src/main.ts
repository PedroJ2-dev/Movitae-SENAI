import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useStaticAssets(
    join(import.meta.dirname,'..','uploads'),
    {
      prefix: '/uploads/'
    }
  );

  // whitelist remove campos que não existem no DTO; transform converte o corpo/query para as classes dos DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
  .setTitle('Movitae - API')
  .setDescription('API de gestão da rede de academias Movitae. Faça login em /auth/login e use o token no botão "Authorize".')
  .setVersion('1.0')
  .addBearerAuth()
  .addTag('auth')
  .addTag('usuarios')
  .addTag('academias')
  .addTag('aulas')
  .build();

  const document = SwaggerModule.createDocument(app,config);
  SwaggerModule.setup('docs',app,document,{
    swaggerOptions: { persistAuthorization: true }
  });

  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD'],
  })

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
