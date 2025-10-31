import { Test, TestingModule } from '@nestjs/testing';
import { ApiApp1Controller } from './api-app-1.controller';
import { ApiApp1Service } from './api-app-1.service';

describe('ApiApp1Controller', () => {
  let apiApp1Controller: ApiApp1Controller;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ApiApp1Controller],
      providers: [ApiApp1Service],
    }).compile();

    apiApp1Controller = app.get<ApiApp1Controller>(ApiApp1Controller);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(apiApp1Controller.getHello()).toBe('Hello World!');
    });
  });
});
