import { Routes } from '@angular/router';
import { LeadDetail } from './pages/lead-detail/lead-detail';

export const LEADS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/lead-list/lead-list').then(m => m.LeadList),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/lead-settings/lead-settings').then(m => m.LeadSettings),
  },
  {
    path: ':id',
    component: LeadDetail,
  },
  // {
  //   path: ':id/edit',

  // }
];
