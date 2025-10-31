import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiApp1Service {
  getHello(): string {
    return 'Hello World!';
  }
}
