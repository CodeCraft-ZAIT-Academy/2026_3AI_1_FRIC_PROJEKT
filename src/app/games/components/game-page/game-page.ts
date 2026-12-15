import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { GameService } from '../../services/game.service';

@Component({
  imports: [RouterLink, MatButtonModule, MatChipsModule, MatIconModule],
  selector: 'app-game-page',
  styleUrl: './game-page.css',
  templateUrl: './game-page.html',
})
export class GamePage {
  private readonly gameService = inject(GameService);

  // @req P20 – id z URL cez input()
  readonly id = input.required<string>();

  // id z URL je text, preto Number()
  readonly game = computed(() => this.gameService.getGameById(Number(this.id())));

  readonly loading = this.gameService.loading;
  readonly loadError = this.gameService.loadError;
}
