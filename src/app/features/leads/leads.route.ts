import { Routes } from '@angular/router';
import { LeadDetail } from './pages/lead-detail/lead-detail';
import { LeadAssignment } from './pages/lead-assignment/lead-assignment';
import { authGuard } from '../../core/guards/auth.guard';
import { roleGuard } from '../../core/guards/role.guard';


export const LEADS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/lead-list/lead-list').then(m => m.LeadList),
  },
  {
    path: 'assignment',
    component: LeadAssignment,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['Admin', 'SalesManager'] },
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
