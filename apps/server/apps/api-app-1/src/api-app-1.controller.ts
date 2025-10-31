import { Controller, Get } from '@nestjs/common';
import { ApiApp1Service } from './api-app-1.service';

@Controller()
export class ApiApp1Controller {
  constructor(private readonly apiApp1Service: ApiApp1Service) {}

  @Get()
  getHello(): string {
    return this.apiApp1Service.getHello();
  }
}
