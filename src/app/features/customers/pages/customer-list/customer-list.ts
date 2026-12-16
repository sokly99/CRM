import { CustomerService } from "./../../data-access/customer.service";
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from "../../models/customers.model";
import { ChevronDown, Eye, LucideAngularModule, Plus, Search, Settings, SquarePen, Trash2 } from "lucide-angular";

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
