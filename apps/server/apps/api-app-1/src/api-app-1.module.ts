import { Module } from '@nestjs/common';
import { ApiApp1Controller } from './api-app-1.controller';
import { ApiApp1Service } from './api-app-1.service';

@Module({
  imports: [],
  controllers: [ApiApp1Controller],
  providers: [ApiApp1Service],
})
export class ApiApp1Module {}
