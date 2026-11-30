import { ActivityList } from "./features/activities/pages/activity-list/activity-list";
import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'deals',
        loadComponent: () =>
            import('./features/deals/pages/deal-list/deal-list').then(m => m.DealList)
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./features/customers/pages/customer-list/customer-list').then(m => m.CustomerList),
      },
      {
        path: 'leads',
        loadComponent: () =>
          import('./features/leads/pages/lead-list/lead-list').then(m => m.LeadList)
      },
      {
        path: 'proposals',
        loadComponent: () =>
          import('./features/proposals/pages/proposal-list/proposal-list').then(m => m.ProposalList)
      },
      {
        path: 'activities',
        loadComponent: () =>
          import('./features/activities/pages/activity-list/activity-list').then(m => m.ActivityList)
      },
      {
        path: 'handovers',
        loadComponent: () =>
          import('./features/handovers/pages/handover-list/handover-list').then(m => m.HandoverList)
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/reports/pages/sales-report/sales-report').then(m => m.SalesReport)
      },
      {
        path: 'team',
        loadComponent: () =>
          import('./features/team/pages/team-list/team-list').then(m => m.TeamList)
      },
      {
        path: 'settings',
        canActivate: [roleGuard(['SalesManager'])],
        loadComponent: () =>
          import('./features/settings/pages/settings/settings').then(m => m.Settings),
          children: [
            {path: '', pathMatch: 'full', redirectTo: 'users' },
            // users, roles, pipeline pages added later
          ],
      },
    ],
  },
];
