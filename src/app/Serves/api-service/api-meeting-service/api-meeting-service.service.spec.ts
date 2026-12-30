import { TestBed } from '@angular/core/testing';

import { ApiMeetingServiceService } from './api-meeting-service.service';

describe('ApiMeetingServiceService', () => {
  let service: ApiMeetingServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiMeetingServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
