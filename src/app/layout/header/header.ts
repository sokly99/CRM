import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { Bell, LucideAngularModule } from 'lucide-angular';
import { filter, map, startWith } from 'rxjs';
import { AuthService, Role } from '../../core/auth/auth.service';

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

  // Company and user info (get these from login later)
  readonly companyName = 'ABC Co., Ltd.';
  readonly userName = 'Test User';
  readonly initials = 'TU';

  // Profile menu
  readonly showProfile = signal(false);
  readonly roleName = signal('Sales Manager');
  readonly roles: { value: Role; label: string }[] = [
    { value: 'SalesManager', label: 'Sales Manager' },
    { value: 'SalesStaff', label: 'Sales Staff' },
  ];

  title = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      startWith(null),
      map(() => {
        let route = this.router.routerState.snapshot.root;
        let title = '';
        while (route) {
          const t = route.routeConfig?.title;
          if (typeof t === 'string') title = t;
          route = route.firstChild!;
        }
        return title;
      }),
    ),
    { initialValue: '' },
  );

  change(role: Role, label: string): void {
    this.auth.switchRole(role);
    this.roleName.set(label);
    this.showProfile.set(false);
  }
}