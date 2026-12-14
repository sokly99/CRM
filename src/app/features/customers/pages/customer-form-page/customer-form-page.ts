import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerForm } from '../../components/customer-form/customer-form';

@Component({
  selector: 'app-customer-form-page',
  imports: [CustomerForm],
  templateUrl: './customer-form-page.html',
  styleUrl: './customer-form-page.css',
})
export class CustomerFormPage {
  constructor(private router: Router){}

  onCancel() {
    this.router.navigate(['/customers']);
  }

  onSubmit(customerData: any) {
    console.log('New customer:', customerData);

    // Later: call customerService.createCustomer(customerData)

    this.router.navigate(['/customers']);
  }
}
