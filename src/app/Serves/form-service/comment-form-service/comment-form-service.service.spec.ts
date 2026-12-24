import { TestBed } from '@angular/core/testing';

import { CommentFormServiceService } from './comment-form-service.service';

describe('CommentFormServiceService', () => {
  let service: CommentFormServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommentFormServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
