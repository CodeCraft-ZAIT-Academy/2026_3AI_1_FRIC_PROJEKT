import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../../games/services/game.service';
import { LibraryService } from '../../services/library.service';

@Component({
  imports: [DatePipe, RouterLink, MatButtonModule, MatIconModule],
  selector: 'app-library-page',
  styleUrl: './library-page.css',
  templateUrl: './library-page.html',
})
export class LibraryPage {
  private readonly libraryService = inject(LibraryService);
  private readonly gameService = inject(GameService);

  readonly libraryGames = this.libraryService.libraryGames;

  // čakám na hry aj na knižnicu
  readonly loading = computed(() => this.gameService.loading() || this.libraryService.loading());
  readonly loadError = computed(
    () => this.gameService.loadError() || this.libraryService.loadError(),
  );

  // na vypísanie hviezdičiek
  readonly stars = [1, 2, 3, 4, 5];

  reload(): void {
    this.gameService.loadGames();
    this.libraryService.loadUserGames();
  }
}
