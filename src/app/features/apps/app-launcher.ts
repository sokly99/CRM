import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FileText, Handshake, LucideAngularModule, Users } from 'lucide-angular';

@Component({
  selector: 'app-app-launcher',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './app-launcher.html',
})
export class AppLauncher {
  readonly apps = [
    { name: 'Lead', icon: Users, path: '/leads', color: 'bg-indigo-600' },
    { name: 'Customers', icon: Users, path: '/customers', color: 'bg-emerald-600' },
    { name: 'Deals', icon: Handshake, path: '/deals', color: 'bg-amber-500' },
    { name: 'Proposals', icon: FileText, path: '/proposals', color: 'bg-rose-500' },
  ];
}