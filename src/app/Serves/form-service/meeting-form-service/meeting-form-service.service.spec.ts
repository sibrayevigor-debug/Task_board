import { TestBed } from '@angular/core/testing';

import { MeetingFormServiceService } from './meeting-form-service.service';

describe('MeetingFormServiceService', () => {
  let service: MeetingFormServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MeetingFormServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
