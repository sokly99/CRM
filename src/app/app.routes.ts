import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { authGuard } from './core/guards/auth.guard';
import { Login } from './features/auth/login/login';

export const routes: Routes = [
  // Outside Shell: no sidebar, no login required
  { path: 'login',
    title: 'Sign in',
    component: Login
  },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],   // protects every page below
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard',
        loadComponent: () =>
          import('./features/dashboard/pages/dashboard/dashboard').then(m => m.Dashboard),
      },
      {
        path: 'customers',
        title: 'Customers',
        loadChildren: () =>
          import('./features/customers/customers.route').then(m => m.CUSTOMER_ROUTES),
      },
      {
        path: 'leads',
        title: 'Leads',
        loadChildren: () =>
          import('./features/leads/leads.route').then(m => m.LEADS_ROUTES),
      },
      {
        path: 'deals',
        title: 'Deals',
        loadChildren: () =>
          import('./features/deals/deals.route').then(m => m.DEAL_ROUTES),
      },
      {
        path: 'reports',
        title: 'Reports',
        loadComponent: () =>
          import('./features/reports/pages/sales-report/sales-report').then(m => m.SalesReport),
      },
    ],
  },
];
