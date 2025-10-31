import { Module } from '@nestjs/common';
import { ApiApp2Controller } from './api-app-2.controller';
import { ApiApp2Service } from './api-app-2.service';

@Module({
  imports: [],
  controllers: [ApiApp2Controller],
  providers: [ApiApp2Service],
})
export class ApiApp2Module {}
