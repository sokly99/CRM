import { CustomerService } from "./../../data-access/customer.service";
import { Component, computed, HostListener, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from "../../models/customers.model";
import { ChevronDown, Eye, LucideAngularModule, Plus, Search, Settings, SquarePen, Trash2 } from "lucide-angular";

type FilterId = 'status' | 'type' | 'priority';
@Component({
  selector: 'app-customer-list',
  imports: [LucideAngularModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList implements OnInit {
  readonly ChevronDown = ChevronDown;
  readonly Plus = Plus;
  readonly Settings = Settings;
  readonly Eye = Eye;
  readonly SquarePen = SquarePen;
  readonly Trash2 = Trash2;
  readonly Search = Search;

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

  // Store cases
  cases = signal<Customer[]>([]);

  // Search
  searchTerm = signal('');

  // Filters
  selectedStatus = signal('');
  selectedPriority = signal('');
  selectedType = signal('');
  selectedCustomer = signal<Customer | null>(null);

  activeMenuId = signal<string | null>(null);
  searchField = signal<'subject' | 'caseNumber'>('subject');


  // Load cases from service
  ngOnInit(): void {
    this.loadCases();
  }


  // Toggle customer action menu
  toggleListCustomerMenu(customer: Customer): void {
    this.activeMenuId.update(currentId =>
      currentId === customer.id ? null : customer.id
    );
  }

  loadCases(): void {
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.cases.set(data);
      },
      error: (error) => {
        console.error('Failed to load cases:', error);
      },
    });
  }

  // filter dropdown menu
  toggleFilter(id: FilterId | 'search') {
    this.openFilter.update(current => (current === id ? null : id));
  }

  // selectSearchField(value: string) {
  //   this.searchField.set(value);
  //   this.openFilter.set(null);
  // }
  selectSearchField(value: 'subject' | 'caseNumber') {
    this.searchField.set(value);
    this.openFilter.set(null);
  }
  selectFilter(id: FilterId, value: string) {
    this.selected.update(s => ({ ...s, [id]: value}));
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
  onDocumentClick(target: EventTarget | null) {
    if (!(target instanceof Element) || !target.closest('[data-filter]')) {
      this.openFilter.set(null);
    }
  }
  @HostListener('document:keydown.escape')
  onEscape() {
    this.openFilter.set(null);
  }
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

  // Search handler
  onSearch(value: string): void {
    this.searchTerm.set(value);
  }

  // Status filter
  onStatusChange(value: string): void {
    this.selectedStatus.set(value);
  }

  // Priority filter
  onPriorityChange(value: string): void {
    this.selectedPriority.set(value);
  }

  onTypeChange(value: string): void {
    this.selectedType.set(value);
  }
  // Toggle dropdown
  toggleCustomerMenu() {
    this.showCustomerMenu.update(value => !value);
  }
  // Create case
  openCreateCase(): void {
    console.log('Open Create Case');
    this.router.navigate(['/customers/create']);
  }
  openCustomerSettings(): void {

    this.selectedCustomer.set(null);
    this.router.navigate(['/customers/settings']);
    console.log('Open Customer settings');
  }
  // ==============================================================
  viewCustomer(customer: Customer) {
    this.activeMenuId.set(null);

    this.router.navigate(['/customers', customer.id]);
  }

  editCustomer(customer: Customer) {
    this.activeMenuId.set(null);

    this.router.navigate(['/customers', customer.id, 'edit']);
  }

  deleteCustomer(customer: Customer) {
    this.activeMenuId.set(null);

    console.log('Delete customer:', customer.id);
  }
}
