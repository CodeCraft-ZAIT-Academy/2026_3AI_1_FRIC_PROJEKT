import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { GameService } from '../../services/game.service';

@Component({
  imports: [MatButtonModule],
  selector: 'app-games-page',
  styleUrl: './games-page.css',
  templateUrl: './games-page.html',
})
export class GamesPage {
  private readonly gameService = inject(GameService);

  readonly games = this.gameService.games;
  readonly loading = this.gameService.loading;
  readonly loadError = this.gameService.loadError;

  reload(): void {
    this.gameService.loadGames();
  }
}
