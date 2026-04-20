import { inject, TestBed } from '@angular/core/testing';

import { SerieService } from './serie.service';
import { HttpClientTestingModule } from "@angular/common/http/testing";

describe('SerieService', () => {
  let service: SerieService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SerieService]
    });
    service = TestBed.inject(SerieService);
  });

  it('should be created', inject([SerieService], (service: SerieService) => {
    expect(service).toBeTruthy();
  }));
});
