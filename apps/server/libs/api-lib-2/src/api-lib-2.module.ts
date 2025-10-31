import { Module } from '@nestjs/common';
import { ApiLib2Service } from './api-lib-2.service';

@Module({
  providers: [ApiLib2Service],
  exports: [ApiLib2Service],
})
export class ApiLib2Module {}
