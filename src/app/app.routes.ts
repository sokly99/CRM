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
        title: 'Dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'deals',
        title: 'Deals',
        loadComponent: () =>
            import('./features/deals/pages/deal-list/deal-list').then(m => m.DealList)
      },
      {
        path: 'customers',
        title: 'Customers',
        loadComponent: () =>
          import('./features/customers/pages/customer-list/customer-list').then(m => m.CustomerList),
      },
      {
        path: 'leads',
        title: 'Leads',
        loadChildren: () =>
          import('./features/leads/leads.route').then(m => m.LEADS_ROUTES)
      },
      {
        path: 'proposals',
        title: 'Proposals',
        loadComponent: () =>
          import('./features/proposals/pages/proposal-list/proposal-list').then(m => m.ProposalList)
      },
      {
        path: 'activities',
        title: 'Activities',
        loadComponent: () =>
          import('./features/activities/pages/activity-list/activity-list').then(m => m.ActivityList)
      },
      {
        path: 'handovers',
        title: 'Handovers',
        loadComponent: () =>
          import('./features/handovers/pages/handover-list/handover-list').then(m => m.HandoverList)
      },
      {
        path: 'reports',
        title: 'Reports',
        loadComponent: () =>
          import('./features/reports/pages/sales-report/sales-report').then(m => m.SalesReport)
      },
      {
        path: 'team',
        title: 'Team',
        loadComponent: () =>
          import('./features/team/pages/team-list/team-list').then(m => m.TeamList)
      },
      {
        path: 'settings',
        title: 'Settings',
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
