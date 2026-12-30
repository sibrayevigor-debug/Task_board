import { TestBed } from '@angular/core/testing';

import { ApiCommentServiceService } from './api-comment-service.service';

describe('ApiCommentServiceService', () => {
  let service: ApiCommentServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiCommentServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
