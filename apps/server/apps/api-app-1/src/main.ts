import { NestFactory } from '@nestjs/core';
import { ApiApp1Module } from './api-app-1.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiApp1Module);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
