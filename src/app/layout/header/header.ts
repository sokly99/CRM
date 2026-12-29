import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Bell, LucideAngularModule } from 'lucide-angular';
import { filter, map, startWith } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  auth = inject(AuthService);
  private router = inject(Router);

  readonly Bell = Bell;

  readonly companyName = 'ABC Co., Ltd.';

  readonly showProfile = signal(false);

  // Get information from the logged-in user
  readonly userName = computed(() =>
    this.auth.user()?.fullName ?? 'User'
  );

  readonly initials = computed(() => {
    const name = this.userName().trim();

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  });

  readonly roleName = computed(() => {
    const role = this.auth.user()?.role;

    switch (role) {
      case 'Admin':
        return 'Administrator';
      case 'SalesManager':
        return 'Sales Manager';
      case 'SalesStaff':
        return 'Sales Staff';
      default:
        return 'User';
    }
  });

  logout(): void {
    this.showProfile.set(false);
    this.auth.logout();
  }

  title = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let route = this.router.routerState.snapshot.root;
        let title = '';

        while (route) {
          const t = route.routeConfig?.title;

          if (typeof t === 'string') {
            title = t;
          }

          route = route.firstChild!;
        }

        return title;
      }),
    ),
    { initialValue: '' },
  );
}
