import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { ShellHeaderComponent } from './shell-header';
import { ShellFooterComponent } from './shell-footer';
import { ShellContentComponent } from './shell-content';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ScreenSize } from '../shared/models/screen-size';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { CurrentScreenSizeService } from '../shared/services/current-screen-size';
import { NgTemplateOutlet } from '@angular/common';
import { ShellSidenavComponent } from './shell-sidenav';

@Component({
  selector: 'hub-shell',
  imports: [
    ShellHeaderComponent,
    ShellFooterComponent,
    ShellContentComponent,
    ShellSidenavComponent,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatToolbar,
    NgTemplateOutlet,
  ],
  providers: [CurrentScreenSizeService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!isSmallScreen()) {
      <ng-container
        *ngTemplateOutlet="hubHeader; context: { isSmallScreen: isSmallScreen() }"
      ></ng-container>
    }
    <mat-drawer-container autosize role="main">
      <mat-drawer
        #drawer
        [class.is-small-screen]="isSmallScreen()"
        aria-label="Side menu"
        [mode]="isSmallScreen() ? 'over' : 'side'"
        opened
      >
        <hub-shell-sidenav
          [isSmallScreen]="isSmallScreen()"
          (close)="isSmallScreen() ? drawer.close() : null"
          ><ng-content select="[shell-sidenav]"></ng-content
        ></hub-shell-sidenav>
      </mat-drawer>
      <mat-drawer-content>
        @if (isSmallScreen()) {
          <ng-container *ngTemplateOutlet="hubHeader"></ng-container>
        }
        <hub-shell-content><ng-content select="[shell-content]"></ng-content></hub-shell-content>
        @if (isSmallScreen()) {
          <ng-container *ngTemplateOutlet="hubFooter"></ng-container>
        }
      </mat-drawer-content>
    </mat-drawer-container>
    @if (!isSmallScreen()) {
      <ng-container *ngTemplateOutlet="hubFooter"></ng-container>
    }

    <ng-template #hubHeader let-isSmallScreen="isSmallScreen">
      <hub-shell-header>
        <ng-content select="[shell-header-left-elements]" header-left-elements>
          <button
            matIconButton
            header-left-elements
            (click)="drawer.toggle()"
            aria-label="Abrir menú"
          >
            <mat-icon>menu</mat-icon>
          </button>
        </ng-content>
        <ng-content select="[shell-header-center-elements]" header-center-elements>
          <span>My App</span>
        </ng-content>
        <ng-content select="[shell-header-right-elements]" header-right-elements></ng-content>
      </hub-shell-header>
    </ng-template>
    <ng-template #hubFooter>
      <hub-shell-footer></hub-shell-footer>
    </ng-template>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      height: 100vh;

      ::ng-deep mat-drawer-container {
        flex-grow: 1;

        mat-drawer {
          width: 300px;
          border-radius: 0;
          padding: 0 1rem;
          border-right: 1px solid var(--mat-sys-surface-container);

          .mat-drawer-inner-container {
            // border-radius: var(--mat-sys-corner-large);
            // background: var(--mat-sys-surface-container);
            // box-shadow: var(--mat-sys-level2);
          }
          &.is-small-screen {
            width: 100%;
          }

          .mat-drawer-toolbar {
            flex-direction: row-reverse;
            background: transparent;
          }
        }

        mat-drawer-content {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
      }
    }
  `,
})
export class ShellComponent {
  ScreenSize = ScreenSize;
  private readonly screenSizeService = inject(CurrentScreenSizeService);
  readonly isSmallScreen = computed(() => {
    return this.screenSizeService.currentScreenSize() <= ScreenSize.Small;
  });
}
