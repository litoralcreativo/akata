import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ShellComponent } from './shell/shell';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { CurrentScreenSizeService } from './shared/services/current-screen-size';
import { AuthenticationService } from './auth/providers';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ShellComponent, MatButtonModule, MatIconModule, AsyncPipe],
  template: `
    <hub-shell>
      <div shell-header-center-elements>
        <div class="img-container">
          <mat-icon class="brand-logo" svgIcon="akata-logo" aria-label="Logo"></mat-icon>
        </div>
      </div>
      @if (isAuthRoute) {
        <!-- No mostramos nada si estamos en auth route -->
      } @else if (!(isAuthenticated() | async)) {
        <button matButton="filled" shell-header-right-elements>
          <mat-icon>login</mat-icon>
          <span>Sign In</span>
        </button>
      } @else {
        <button matIconButton shell-header-right-elements>
          <mat-icon>account_circle</mat-icon>
        </button>
      }

      <router-outlet shell-content></router-outlet>
    </hub-shell>
  `,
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
  auth = inject(AuthenticationService);
  readonly ss = inject(CurrentScreenSizeService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  constructor() {
    const iconRegistry = inject(MatIconRegistry);
    const sanitizer = inject(DomSanitizer);
    iconRegistry.addSvgIcon('akata-logo', sanitizer.bypassSecurityTrustResourceUrl('logo.svg'));
  }

  readonly isAuthenticated = computed(() => {
    return this.auth.isAuthenticated();
  });

  get isAuthRoute() {
    const result = this.router.url.startsWith('/auth/');
    return result;
  }
}
