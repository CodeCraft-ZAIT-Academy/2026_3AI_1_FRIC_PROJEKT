import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

interface NavItem {
  label: string;
  icon: string;
  link: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, MatIconModule],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  readonly navItems: NavItem[] = [
    { label: 'Prehľad', icon: 'dashboard', link: '/dashboard' },
    { label: 'Hry', icon: 'sports_esports', link: '/games' },
    { label: 'Moja knižnica', icon: 'collections_bookmark', link: '/library' },
    { label: 'Štatistiky', icon: 'bar_chart', link: '/statistics' },
    { label: 'Administrácia', icon: 'admin_panel_settings', link: '/admin' },
  ];
}
