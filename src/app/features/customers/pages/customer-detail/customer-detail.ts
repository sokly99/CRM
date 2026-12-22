import { History } from "./components/history/history";
import { Component, computed, signal } from '@angular/core';
import { Cancel } from './components/cancel/cancel';
import { Close } from './components/close/close';
import { Details } from './components/details/details';
import { Investigation } from './components/investigation/investigation';
import { Reopen } from './components/reopen/reopen';
import { Resolution } from './components/resolution/resolution';
import { WaitCustomerReply } from './components/wait-customer-reply/wait-customer-reply';
import { RouterLink } from '@angular/router';
const TABS = [
  { id: 'details',             label: 'Details',             action: 'Edit Details' },
  { id: 'investigation',       label: 'Investigation',       action: '+ Add Investigation' },
  { id: 'resolution',          label: 'Resolution',          action: '+ Add Resolution' },
  { id: 'wait-customer-reply', label: 'Wait Customer Reply', action: '+ Request Reply' },
  { id: 'reopen',              label: 'Reopen',              action: 'Reopen Case' },
  { id: 'close',               label: 'Close',               action: 'Close Case' },
  { id: 'cancel',              label: 'Cancel',              action: 'Cancel Case' },
  { id: 'history',             label: 'History',             action: '' },
] as const;

type CustomerDetailTab = (typeof TABS)[number]['id'];

@Component({
  selector: 'app-customer-detail',
  imports: [RouterLink,Details, Investigation, Resolution, WaitCustomerReply,
            Reopen, Close, Cancel, History],
  templateUrl: './customer-detail.html',
  
})
export class CustomerDetail {
  readonly tabs = TABS;

  activeTab = signal<CustomerDetailTab>('details');
  current = computed(() => TABS.find(t => t.id === this.activeTab())!);

  runAction(): void {
    // Replace with your real logic for each tab
    console.log(this.current().action);
  }
}
