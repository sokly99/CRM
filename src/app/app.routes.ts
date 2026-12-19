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
        loadChildren: () =>
            import('./features/deals/deals.route').then(m => m.DEAL_ROUTES),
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
          import('./features/leads/leads.route').then(m => m.LEADS_ROUTES)
      },
     
   
   
      {
        path: 'reports',
        title: 'Reports',
        loadComponent: () =>
          import('./features/reports/pages/sales-report/sales-report').then(m => m.SalesReport)
      },
    
      
    ],
  },
];
