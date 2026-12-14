import { Component, computed, signal } from '@angular/core';
import { ChevronDown, LucideAngularModule, Plus } from 'lucide-angular';
import { Details } from './components/details/details';
import { Investigation } from './components/investigation/investigation';
import { Resolution } from './components/resolution/resolution';
import { WaitCustomerReply } from './components/wait-customer-reply/wait-customer-reply';
import { Reopen } from './components/reopen/reopen';
import { Close } from './components/close/close';
import { Cancel } from './components/cancel/cancel';
import { History } from './components/history/history';

type CustomerDetailTab = 'details' | 'investigation' | 'resolution' | 'wait-customer-reply'|
                          'reopen' | 'close' | 'cancel' | 'history'

@Component({
  selector: 'app-customer-detail',
  imports: [Details, Investigation, Resolution, WaitCustomerReply,
            Reopen, Close, Cancel, History, LucideAngularModule],
  templateUrl: './customer-detail.html',
  styleUrl: './customer-detail.css',
})
export class CustomerDetail {
  readonly Plus = Plus;
  readonly ChevronDown = ChevronDown;

  activeTab = signal<CustomerDetailTab>('details');
  showActionMenu = signal(false);

  pageTitle = computed(() => {
    switch (this.activeTab()) {
      case 'details':
        return 'Details';
      case 'investigation':
        return 'Investigation';
      case 'resolution':
        return 'Resolution';
      case 'wait-customer-reply':
        return 'Wait Customer Reply';
      case 'reopen':
        return 'Reopen';
      case 'close':
        return 'Close';
      case 'cancel':
        return 'Cancel';
      case 'history':
        return 'History';
    }
  });
  actionLabel = computed(() => {
    switch (this.activeTab()) {
      case 'details':
        return 'Details';
      case 'investigation':
        return 'Investigation';
      case 'resolution':
        return 'Resolution';
      case 'wait-customer-reply':
        return 'Wait Customer Reply';
      case 'reopen':
        return 'Reopen';
      case 'close':
        return 'Close';
      case 'cancel':
        return 'Cancel';
      case 'history':
        return 'History';
    }
  });

  toggleActionMenu(): void {
    this.showActionMenu.update(value => !value);
  }
  openCreate(): void {
    this.showActionMenu.set(false);

    switch (this.activeTab()) {

      case 'details':
        this.openEditDetails();
        break;

      case 'investigation':
        this.addInvestigation();
        break;

      case 'resolution':
        this.addResolution();
        break;

      case 'wait-customer-reply':
        this.addCustomerReplyRequest();
        break;

      case 'reopen':
        this.reopenCase();
        break;

      case 'close':
        this.closeCase();
        break;

      case 'cancel':
        this.cancelCase();
        break;

      case 'history':
        // No create action for history
        break;
    }
  }
  openEditDetails(): void {
    console.log('Edit Customer Details');
  }

  addInvestigation(): void {
    console.log('Add Investigation');
  }

  addResolution(): void {
    console.log('Add Resolution');
  }

  addCustomerReplyRequest(): void {
    console.log('Add Customer Reply Request');
  }

  reopenCase(): void {
    console.log('Reopen Customer Case');
  }

  closeCase(): void {
    console.log('Close Customer Case');
  }

  cancelCase(): void {
    console.log('Cancel Customer Case');
  }
}
