import { Routes } from '@angular/router';
import { LeadDetail } from './pages/lead-detail/lead-detail';
//import { CreateEdit } from './pages/create-edit/create-edit';

export const LEADS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/lead-list/lead-list').then(m => m.LeadList),
  },
  //{
    //path: 'create-lead-page',
    //component: CreateEdit,
  //},
  {
    path: 'settings',
    loadComponent: () => import('./pages/lead-settings/lead-settings').then(m => m.LeadSettings),
  },
  {
    path: ':id',
    component: LeadDetail,
  },
];
