import { TestBed } from '@angular/core/testing';

import { ZomatosService } from './zomatos.service';

describe('ZomatosService', () => {
  let service: ZomatosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ZomatosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
