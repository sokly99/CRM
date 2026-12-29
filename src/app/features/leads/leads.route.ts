import { Routes } from '@angular/router';
import { LeadDetail } from './pages/lead-detail/lead-detail';


export const LEADS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/lead-list/lead-list').then(m => m.LeadList),
  },
  {
    path: 'create-lead-page',
loadComponent: () => import('./pages/create-lead-page/create-update-lead-page').then(m => m.CreateLeadPage),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/lead-settings/lead-settings').then(m => m.LeadSettings),
  },

  {
    path: ':id',
    component: LeadDetail,
  },
];
