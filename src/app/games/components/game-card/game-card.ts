import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { Game } from '../../game';

@Component({
  imports: [RouterLink, MatCardModule, MatChipsModule, MatIconModule],
  selector: 'app-game-card',
  styleUrl: './game-card.css',
  templateUrl: './game-card.html',
})
export class GameCard {
  // @req P6 – hru dostane od rodiča cez input()
  readonly game = input.required<Game>();
}
