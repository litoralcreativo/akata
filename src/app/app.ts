import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellComponent } from './shell/shell';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { CurrentScreenSizeService } from './shared/services/current-screen-size';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShellComponent, MatButtonModule, MatIconModule],
  template: ` <hub-shell>
    <div shell-header-center-elements>
      <div class="img-container">
        <mat-icon class="brand-logo" svgIcon="akata-logo" aria-label="Logo"></mat-icon>
      </div>
    </div>
    @if (!ss.isSmallScreen() && !user()) {
      <button matButton="filled" shell-header-right-elements>
        <mat-icon>login</mat-icon>
        <span>Sign In</span>
      </button>
    } @else if (ss.isSmallScreen() && !user()) {
      <button matIconButton shell-header-right-elements>
        <mat-icon>login</mat-icon>
      </button>
    } @else {
      <button matIconButton shell-header-right-elements><mat-icon>account_circle</mat-icon></button>
    }
    <router-outlet shell-content></router-outlet>
  </hub-shell>`,
  styles: `
    .img-container {
      display: flex;
      justify-content: center;
      align-items: center;
      .brand-logo {
        height: 40px;
        width: 100px;
        fill: var(--logo-fill, black);
        transition: fill 0.2s;
      }
    }
    .brand-logo {
      height: 40px;
      width: 100px;
      fill: var(--logo-fill, black);
    }

    :root {
      --logo-fill: black;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --logo-fill: white;
      }
    }
  `,
})
export class App {
  user = signal(0);
  readonly ss = inject(CurrentScreenSizeService);

  constructor() {
    const iconRegistry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    iconRegistry.addSvgIcon('akata-logo', sanitizer.bypassSecurityTrustResourceUrl('logo.svg'));
  }
}
