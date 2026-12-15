import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { LibraryApiService } from './library-api.service';

describe('LibraryApiService', () => {
  let service: LibraryApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });
    service = TestBed.inject(LibraryApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
