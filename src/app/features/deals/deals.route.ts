import { Routes } from "@angular/router";
import { DealList } from "./pages/deal-list/deal-list";
import { Pipeline } from "./pages/pipeline/pipeline";
import { DealDetail } from "./pages/deal-detail/deal-detail";

export const DEAL_ROUTES: Routes = [
  {
    path: '',
    component: DealList
  },
  {
    path: 'pipeline',
    component: Pipeline
  },
  {
    path: ':id',
    component: DealDetail
  }
];
