import { TitleCasePipe } from '@angular/common';
import { Component, input, OnInit, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'hub-shell-sidenav',
  imports: [
    MatListModule,
    MatIconModule,
    TitleCasePipe,
    MatToolbarModule,
    MatButtonModule,
    MatBadgeModule,
  ],
  template: `<ng-container shell-sidenav>
    <mat-nav-list>
      <!-- @if (isSmallScreen()) {
        <mat-toolbar class="mat-drawer-toolbar">
          <button
            matIconButton
            header-left-elements
            (click)="onCloseClick()"
            aria-label="Cerrar menú"
          >
            <mat-icon>close</mat-icon>
          </button>
        </mat-toolbar>
      } -->
      @for (link of topFragments; track link) {
        <a
          mat-list-item
          [activated]="activeLink === link.name"
          href="#{{ link.name }}"
          (click)="$event.preventDefault(); onNavLinkClick(link.name)"
        >
          <mat-icon matListItemIcon matBadge="{{ link.badage }}">{{ link.icon }}</mat-icon>
          <span matListItemTitle>{{ link.name | titlecase }}</span>
        </a>
      }
    </mat-nav-list>
    <div class="height-spacer"></div>
    <mat-nav-list>
      @for (link of bottomFragments; track link) {
        <a
          mat-list-item
          [activated]="activeLink === link.name"
          href="#{{ link.name }}"
          (click)="$event.preventDefault(); onNavLinkClick(link.name)"
        >
          <mat-icon matListItemIcon matBadge="{{ link.badage }}">{{ link.icon }}</mat-icon>
          <span matListItemTitle>{{ link.name | titlecase }}</span>
        </a>
      }
    </mat-nav-list>
  </ng-container>`,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;

      .height-spacer {
        flex-grow: 1;
      }
    }
  `,
})
export class ShellSidenavComponent {
  isSmallScreen = input(false);
  close = output();

  activeLink: string | null = null;
  topFragments: Fragment[] = [
    { name: 'Aprendizaje', icon: 'school' },
    { name: 'Noticias', icon: 'article', badage: '+2' },
    { name: 'Turnos', icon: 'event' },
    { name: 'Clases grabadas', icon: 'play_circle' },
    { name: 'Logros / Progreso', icon: 'emoji_events' },
  ];
  bottomFragments: Fragment[] = [
    { name: 'Mensajes', icon: 'inbox', badage: '+3' },
    { name: 'Configuración', icon: 'settings' },
  ];

  onCloseClick() {
    this.close.emit();
  }

  onNavLinkClick(linkName: string) {
    this.activeLink = linkName;
    this.close.emit();
  }
}

export interface Fragment {
  name: string;
  icon: string;
  badage?: string;
}
