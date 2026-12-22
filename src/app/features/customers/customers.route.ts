import { Routes } from "@angular/router";
import { CustomerList } from "./pages/customer-list/customer-list";
import { CustomerDetail } from "./pages/customer-detail/customer-detail";
import { CustomerSettings } from "./pages/customer-settings/customer-settings";


export const CUSTOMER_ROUTES: Routes = [
  {
    path: '',
    component: CustomerList,
  },
 {
  path: 'create',
  loadComponent: () => import('./pages/create-customercase-page/create-customercase-page').then(m => m.CreateCasePage),
},
  {
    path: 'settings',
    component: CustomerSettings,
  },
  {
    path: ':id',
    component: CustomerDetail,
  }
];
