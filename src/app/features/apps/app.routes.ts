import { Routes } from '@angular/router';
import { AppLauncher } from './app-launcher';
import { LeadList } from '../leads/pages/lead-list/lead-list';

export const routes: Routes = [
  { path: '', component: AppLauncher },
  { path: 'leads', component: LeadList },
];