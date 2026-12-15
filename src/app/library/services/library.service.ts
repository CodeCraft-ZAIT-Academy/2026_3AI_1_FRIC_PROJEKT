import { computed, inject, Injectable, signal } from '@angular/core';
import { GameService } from '../../games/services/game.service';
import { LibraryGame, UserGame } from '../user-game';
import { LibraryApiService } from './library-api.service';

// @req P16 – zdieľaný stav knižnice v službe
@Injectable({ providedIn: 'root' })
export class LibraryService {
  private readonly libraryApi = inject(LibraryApiService);
  private readonly gameService = inject(GameService);

  // @req P17 – stav v signáloch, von len na čítanie
  private readonly _userGames = signal<UserGame[]>([]);
  readonly userGames = this._userGames.asReadonly();

  private readonly _loading = signal(true);
  readonly loading = this._loading.asReadonly();

  private readonly _loadError = signal('');
  readonly loadError = this._loadError.asReadonly();

  // @req V3, P17 – ku každej položke sa cez gameId dohľadá hra
  readonly libraryGames = computed(() => {
    const result: LibraryGame[] = [];

    for (const userGame of this.userGames()) {
      const game = this.gameService.getGameById(userGame.gameId);
      if (game) {
        result.push({ userGame, game });
      }
    }

    return result;
  });

  constructor() {
    this.loadUserGames();
  }

  loadUserGames(): void {
    this._loading.set(true);
    this._loadError.set('');

    this.libraryApi.getUserGames().subscribe({
      next: (userGames) => {
        this._userGames.set(userGames);
        this._loading.set(false);
      },
      error: () => {
        this._loadError.set('Knižnicu sa nepodarilo načítať. Skontroluj, či beží JSON Server.');
        this._loading.set(false);
      },
    });
  }
}
