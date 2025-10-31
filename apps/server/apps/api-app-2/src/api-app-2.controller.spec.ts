import { Test, TestingModule } from '@nestjs/testing';
import { ApiApp2Controller } from './api-app-2.controller';
import { ApiApp2Service } from './api-app-2.service';

describe('ApiApp2Controller', () => {
  let apiApp2Controller: ApiApp2Controller;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ApiApp2Controller],
      providers: [ApiApp2Service],
    }).compile();

    apiApp2Controller = app.get<ApiApp2Controller>(ApiApp2Controller);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(apiApp2Controller.getHello()).toBe('Hello World!');
    });
  });
});
