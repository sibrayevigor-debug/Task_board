import { TestBed } from '@angular/core/testing';

import { ApiPokerServiceService } from './api-poker-service.service';

describe('ApiPokerServiceService', () => {
  let service: ApiPokerServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiPokerServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
