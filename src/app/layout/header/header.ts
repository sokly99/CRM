import { Component, inject } from '@angular/core';
import { AuthService, Role } from '../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  auth = inject(AuthService);

  change(event: Event) {
    this.auth.switchRole((event.target as HTMLSelectElement).value as Role);
  }
}
