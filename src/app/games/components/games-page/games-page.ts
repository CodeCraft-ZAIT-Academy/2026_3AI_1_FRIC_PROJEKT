import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { GameService } from '../../services/game.service';
import { GameCard } from '../game-card/game-card';

@Component({
  imports: [
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    GameCard,
  ],
  selector: 'app-games-page',
  styleUrl: './games-page.css',
  templateUrl: './games-page.html',
})
export class GamesPage {
  private readonly gameService = inject(GameService);

  readonly games = this.gameService.games;
  readonly loading = this.gameService.loading;
  readonly loadError = this.gameService.loadError;

  // filtre
  readonly searchText = signal('');
  readonly genre = signal('all');
  readonly platform = signal('all');
  readonly sortBy = signal('none');

  // @req P17 – žánre a platformy pre výber sa zoberú z hier
  readonly genres = computed(() => [...new Set(this.games().map((game) => game.genre))].sort());
  readonly platforms = computed(() =>
    [...new Set(this.games().flatMap((game) => game.platforms))].sort(),
  );

  // @req P15, V5, P17 – hľadanie + žáner + platforma naraz a zoradenie
  readonly visibleGames = computed(() => {
    const text = this.searchText().trim().toLowerCase();

    const filtered = this.games().filter(
      (game) =>
        (game.title.toLowerCase().includes(text) ||
          game.developer.toLowerCase().includes(text)) &&
        (this.genre() === 'all' || game.genre === this.genre()) &&
        (this.platform() === 'all' || game.platforms.includes(this.platform())),
    );

    // kópia, aby sa nemenilo pole v službe
    const sorted = [...filtered];
    switch (this.sortBy()) {
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'year':
        return sorted.sort((a, b) => b.releaseYear - a.releaseYear);
      default:
        return sorted;
    }
  });

  resetFilters(): void {
    this.searchText.set('');
    this.genre.set('all');
    this.platform.set('all');
    this.sortBy.set('none');
  }

  reload(): void {
    this.gameService.loadGames();
  }
}
