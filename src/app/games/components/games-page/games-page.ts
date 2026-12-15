import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { GameService } from '../../services/game.service';
import { GameCard } from '../game-card/game-card';

// čo sa ukladá do localStorage
interface GameFilters {
  searchText: string;
  genre: string;
  platform: string;
  sortBy: string;
}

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

  private readonly filtersKey = 'playoraFilters';
  private readonly savedFilters = this.loadFilters();

  // filtre
  readonly searchText = signal(this.savedFilters.searchText);
  readonly genre = signal(this.savedFilters.genre);
  readonly platform = signal(this.savedFilters.platform);
  readonly sortBy = signal(this.savedFilters.sortBy);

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
    this.saveFilters();
  }

  reload(): void {
    this.gameService.loadGames();
  }

  // @req P24 – filtre ostanú aj po obnovení stránky
  saveFilters(): void {
    const filters: GameFilters = {
      searchText: this.searchText(),
      genre: this.genre(),
      platform: this.platform(),
      sortBy: this.sortBy(),
    };
    localStorage.setItem(this.filtersKey, JSON.stringify(filters));
  }

  // @req P24 – prázdny alebo pokazený localStorage = predvolené filtre
  private loadFilters(): GameFilters {
    const defaults: GameFilters = { searchText: '', genre: 'all', platform: 'all', sortBy: 'none' };

    const saved = localStorage.getItem(this.filtersKey);
    if (!saved) return defaults;

    try {
      const data = JSON.parse(saved);
      return {
        searchText: typeof data.searchText === 'string' ? data.searchText : defaults.searchText,
        genre: typeof data.genre === 'string' ? data.genre : defaults.genre,
        platform: typeof data.platform === 'string' ? data.platform : defaults.platform,
        sortBy: typeof data.sortBy === 'string' ? data.sortBy : defaults.sortBy,
      };
    } catch {
      return defaults;
    }
  }
}
