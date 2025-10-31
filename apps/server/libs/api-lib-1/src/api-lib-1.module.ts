import { Module } from '@nestjs/common';
import { ApiLib1Service } from './api-lib-1.service';

@Module({
  providers: [ApiLib1Service],
  exports: [ApiLib1Service],
})
export class ApiLib1Module {}
