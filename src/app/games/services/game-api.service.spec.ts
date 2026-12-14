import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { GameApiService } from './game-api.service';

describe('GameApiService', () => {
  let service: GameApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });
    service = TestBed.inject(GameApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
