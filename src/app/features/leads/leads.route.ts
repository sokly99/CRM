import { Routes } from '@angular/router';

export const LEADS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/lead-list/lead-list').then(m => m.LeadList),
  }
];
