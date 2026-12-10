import { Routes } from '@angular/router';
import { DashboardPage } from './dashboard/components/dashboard-page/dashboard-page';
import { GamesPage } from './games/components/games-page/games-page';
import { GamePage } from './games/components/game-page/game-page';
import { LibraryPage } from './library/components/library-page/library-page';
import { StatisticsPage } from './statistics/components/statistics-page/statistics-page';
import { AdminGames } from './admin/components/admin-games/admin-games';
import { AdminGameEdit } from './admin/components/admin-game-edit/admin-game-edit';
import { NotFound } from './shared/components/not-found/not-found';

// @req P18 – stránky s titulkom, parameter v URL, presmerovanie a 404
export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  { path: 'dashboard', component: DashboardPage, title: 'Playora – Prehľad' },

  { path: 'games', component: GamesPage, title: 'Playora – Hry' },
  { path: 'games/:id', component: GamePage, title: 'Playora – Detail hry' },

  { path: 'library', component: LibraryPage, title: 'Playora – Moja knižnica' },

  { path: 'statistics', component: StatisticsPage, title: 'Playora – Štatistiky' },

  { path: 'admin', component: AdminGames, title: 'Playora – Administrácia' },
  { path: 'admin/new', component: AdminGameEdit, title: 'Playora – Nová hra' },
  { path: 'admin/:id/edit', component: AdminGameEdit, title: 'Playora – Úprava hry' },

  { path: '**', component: NotFound, title: 'Playora – Stránka sa nenašla' },
];
