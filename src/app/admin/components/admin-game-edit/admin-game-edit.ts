import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-admin-game-edit',
  styleUrl: './admin-game-edit.css',
  templateUrl: './admin-game-edit.html',
})
export class AdminGameEdit {
  // bez id = nová hra
  readonly id = input<string | undefined>();
}
