import { Test, TestingModule } from '@nestjs/testing';
import { ApiLib2Service } from './api-lib-2.service';

describe('ApiLib2Service', () => {
  let service: ApiLib2Service;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ApiLib2Service],
    }).compile();

    service = module.get<ApiLib2Service>(ApiLib2Service);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
