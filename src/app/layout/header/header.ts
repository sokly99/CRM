import { Component, inject } from '@angular/core';
import { AuthService, Role } from '../../core/auth/auth.service';
import { LucideAngularModule, Bell, Search, Plus } from 'lucide-angular';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
[x: string]: any;
  auth = inject(AuthService);
  readonly Search = Search;
  readonly Bell = Bell;
  readonly Plus = Plus;
  private router = inject(Router);

  title = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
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
        // while (route.firstChild) route = route.firstChild;
        // return (route.data['title'] as string) ?? '';
      }),
    ),
    { initialValue: '' },
  );


  change(event: Event) {
        // const role = (event.target as HTMLSelectElement).value;
    this.auth.switchRole((event.target as HTMLSelectElement).value as Role);
  }
}
