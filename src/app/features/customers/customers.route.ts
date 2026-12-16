import { Routes } from "@angular/router";
import { CustomerList } from "./pages/customer-list/customer-list";
import { CustomerDetail } from "./pages/customer-detail/customer-detail";
import { CustomerSettings } from "./pages/customer-settings/customer-settings";
import { CustomerFormPage } from "./pages/customer-form-page/customer-form-page";

export const CUSTOMER_ROUTES: Routes = [
  {
    path: '',
    component: CustomerList,
  },
  {
    path: 'create',
    component: CustomerFormPage,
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
