import { Controller, Get } from '@nestjs/common';
import { ApiApp2Service } from './api-app-2.service';

@Controller()
export class ApiApp2Controller {
  constructor(private readonly apiApp2Service: ApiApp2Service) {}

  @Get()
  getHello(): string {
    return this.apiApp2Service.getHello();
  }
}
