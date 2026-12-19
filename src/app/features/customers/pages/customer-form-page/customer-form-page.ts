import { Component, inject, input, output, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerForm } from '../../components/customer-form/customer-form';
import { Customer } from '../../models/customers.model';

@Component({
  selector: 'app-customer-form-page',
  imports: [CustomerForm],
  templateUrl: './customer-form-page.html',
  styleUrl: './customer-form-page.css',
})
export class CustomerFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private customerId = this.route.snapshot.queryParamMap.get('id');

  isEditMode = signal(this.customerId !== null);
  customer = input<Customer | null>(null);
  close = output<void>();
  save = output<Customer>();
  // constructor(private router: Router){}

  onCancel() {
    this.router.navigate(['/customers']);
  }

  onSubmit(customerData: any) {
    console.log('New customer:', customerData);

    // Later: call customerService.createCustomer(customerData)

    this.router.navigate(['/customers']);
  }
    onClose(): void {
    this.router.navigate(['/customers']);
  }
}
