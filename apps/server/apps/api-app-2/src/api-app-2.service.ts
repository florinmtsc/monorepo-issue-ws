import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiApp2Service {
  getHello(): string {
    return 'Hello World!';
  }
}
