import { Test, TestingModule } from '@nestjs/testing';
import { ApiLib1Service } from './api-lib-1.service';

describe('ApiLib1Service', () => {
  let service: ApiLib1Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ApiLib1Service],
    }).compile();

    service = module.get<ApiLib1Service>(ApiLib1Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
