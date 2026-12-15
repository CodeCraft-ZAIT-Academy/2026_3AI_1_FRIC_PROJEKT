import { inject, Injectable, signal } from '@angular/core';
import { Game } from '../game';
import { GameApiService } from './game-api.service';

// @req P16 – zdieľaný stav hier v službe
@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly gameApi = inject(GameApiService);

  // @req P17 – stav v signáloch, von len na čítanie
  private readonly _games = signal<Game[]>([]);
  readonly games = this._games.asReadonly();

  private readonly _loading = signal(true);
  readonly loading = this._loading.asReadonly();

  private readonly _loadError = signal('');
  readonly loadError = this._loadError.asReadonly();

  constructor() {
    this.loadGames();
  }

  getGameById(id: number): Game | undefined {
    return this.games().find((game) => game.id === id);
  }

  loadGames(): void {
    this._loading.set(true);
    this._loadError.set('');

    this.gameApi.getGames().subscribe({
      next: (games) => {
        this._games.set(games);
        this._loading.set(false);
      },
      error: () => {
        this._loadError.set('Hry sa nepodarilo načítať. Skontroluj, či beží JSON Server.');
        this._loading.set(false);
      },
    });
  }
}
