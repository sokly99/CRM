import { Component, inject } from '@angular/core';
import { AuthService, Role } from '../../core/auth/auth.service';
import { LucideAngularModule, Bell, Search } from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  auth = inject(AuthService);
    Search = Search;
    Bell = Bell;

  change(event: Event) {
    this.auth.switchRole((event.target as HTMLSelectElement).value as Role);
  }
}
