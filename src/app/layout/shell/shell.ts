import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Sidebar, Header, LucideAngularModule],
  templateUrl: './shell.html',
})
export class Shell {
icons: any;
stats: any;
pipeline: any;
deals: any;
activities: any;
}
