import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-game-page',
  styleUrl: './game-page.css',
  templateUrl: './game-page.html',
})
export class GamePage {
  // @req P20 – id z URL cez input()
  readonly id = input.required<string>();
}
