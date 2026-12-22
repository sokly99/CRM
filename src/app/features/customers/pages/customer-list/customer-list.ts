import { Component, computed, HostListener, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ChevronDown, Eye, LucideAngularModule, Plus, Search, Settings, SquarePen, Trash2 } from 'lucide-angular';
import { CustomerService } from '../../data-access/customer.service';
import { Customer } from '../../models/customers.model';

type FilterId = 'status' | 'type' | 'priority';

@Component({
  selector: 'app-customer-list',
  imports: [LucideAngularModule],
  templateUrl: './customer-list.html',
})
export class CustomerList implements OnInit {
  readonly ChevronDown = ChevronDown;
  readonly Plus = Plus;
  readonly Settings = Settings;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Trash2 = Trash2;
  readonly Search = Search;

  // Badge colors for status and priority
  readonly badge: Record<string, string> = {
    New: 'bg-blue-100 text-blue-700',
    Investigating: 'bg-amber-100 text-amber-700',
    Solution_Provided: 'bg-indigo-100 text-indigo-700',
    Pending_Reply: 'bg-purple-100 text-purple-700',
    Reopened: 'bg-orange-100 text-orange-700',
    Closed: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
    Low: 'bg-slate-100 text-slate-700',
    Normal: 'bg-blue-100 text-blue-700',
    High: 'bg-orange-100 text-orange-700',
    Urgent: 'bg-red-100 text-red-700',
  };

  readonly openFilter = signal<FilterId | 'search' | null>(null);
  readonly selected = signal<Record<FilterId, string>>({ status: '', type: '', priority: '' });

  readonly searchOpts: { value: 'subject' | 'caseNumber'; label: string }[] = [
    { value: 'subject', label: 'Subject' },
    { value: 'caseNumber', label: 'Case Number' },
  ];

  readonly filters: { id: FilterId; label: string; options: { value: string; label: string }[] }[] = [
    {
      id: 'status',
      label: 'Status',
      options: [
        { value: '', label: 'All statuses' },
        { value: 'New', label: 'New' },
        { value: 'Investigating', label: 'Investigating' },
        { value: 'Solution_Provided', label: 'Solution Provided' },
        { value: 'Pending_Reply', label: 'Pending Reply' },
        { value: 'Reopened', label: 'Reopened' },
        { value: 'Closed', label: 'Closed' },
        { value: 'Cancelled', label: 'Cancelled' },
      ],
    },
    {
      id: 'type',
      label: 'Type',
      options: [
        { value: '', label: 'All types' },
        { value: 'Technical', label: 'Technical' },
        { value: 'Billing', label: 'Billing' },
        { value: 'Account', label: 'Account' },
        { value: 'Feature_Request', label: 'Feature Request' },
        { value: 'Other', label: 'Other' },
      ],
    },
    {
      id: 'priority',
      label: 'Priority',
      options: [
        { value: '', label: 'All priorities' },
        { value: 'Low', label: 'Low' },
        { value: 'Normal', label: 'Normal' },
        { value: 'High', label: 'High' },
        { value: 'Urgent', label: 'Urgent' },
      ],
    },
  ];

  private router = inject(Router);
  private customerService = inject(CustomerService);

  showCustomerMenu = signal(false);
  cases = signal<Customer[]>([]);
  searchTerm = signal('');
  selectedStatus = signal('');
  selectedPriority = signal('');
  selectedType = signal('');
  selectedCustomer = signal<Customer | null>(null);
  activeMenuId = signal<string | null>(null);
  searchField = signal<'subject' | 'caseNumber'>('subject');

  // Filter cases
  filtered = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();
    const priority = this.selectedPriority();
    const field = this.searchField();

    return this.cases().filter(item => {
      const text = field === 'caseNumber' ? item.caseNo : item.subject;

      return text.toLowerCase().includes(search)
        && (!status || item.status === status)
        && (!priority || item.priority === priority);
    });
  });

  ngOnInit(): void {
    this.loadCases();
  }

  loadCases(): void {
    this.customerService.getCustomers().subscribe({
      next: data => this.cases.set(data),
      error: error => console.error('Failed to load cases:', error),
    });
  }

  // Filter dropdowns
  toggleFilter(id: FilterId | 'search'): void {
    this.openFilter.update(current => (current === id ? null : id));
  }

  selectSearchField(value: 'subject' | 'caseNumber'): void {
    this.searchField.set(value);
    this.openFilter.set(null);
  }

  selectFilter(id: FilterId, value: string): void {
    this.selected.update(s => ({ ...s, [id]: value }));
    this.openFilter.set(null);

    if (id === 'status') this.onStatusChange(value);
    if (id === 'priority') this.onPriorityChange(value);
    if (id === 'type') this.onTypeChange(value);
  }

  buttonLabel(filter: (typeof this.filters)[number]) {
    const val = this.selected()[filter.id];
    return val ? filter.options.find(o => o.value === val)?.label : filter.label;
  }

  @HostListener('document:click', ['$event.target'])
  onDocumentClick(target: EventTarget | null): void {
    if (!(target instanceof Element) || !target.closest('[data-filter]')) {
      this.openFilter.set(null);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.openFilter.set(null);
  }

  onSearch(value: string): void {
    this.searchTerm.set(value);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  onPriorityChange(value: string): void {
    this.selectedPriority.set(value);
  }

  onTypeChange(value: string): void {
    this.selectedType.set(value);
  }

  // Header menu
  toggleCustomerMenu(): void {
    this.showCustomerMenu.update(value => !value);
  }

  openCreateCase(): void {
    this.router.navigate(['/customers/create']);
  }

  openCustomerSettings(): void {
    this.selectedCustomer.set(null);
    this.router.navigate(['/customers/settings']);
  }

  // Row actions
  toggleListCustomerMenu(customer: Customer): void {
    this.activeMenuId.update(currentId => (currentId === customer.id ? null : customer.id));
  }

  viewCustomer(customer: Customer): void {
    this.activeMenuId.set(null);
    this.router.navigate(['/customers', customer.id]);
  }

  editCustomer(customer: Customer): void {
    this.activeMenuId.set(null);
    this.router.navigate(['/customers', customer.id, 'edit']);
  }

  deleteCustomer(customer: Customer): void {
    this.activeMenuId.set(null);
    console.log('Delete customer:', customer.id);
  }
}