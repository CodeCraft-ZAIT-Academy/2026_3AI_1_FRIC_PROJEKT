import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserGame } from '../user-game';

// @req P21 – HTTP komunikácia v samostatnej službe
@Injectable({ providedIn: 'root' })
export class LibraryApiService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/userGames';

  getUserGames(): Observable<UserGame[]> {
    return this.http.get<UserGame[]>(this.url);
  }
}
