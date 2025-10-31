import { NestFactory } from '@nestjs/core';
import { ApiApp2Module } from './api-app-2.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiApp2Module);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
