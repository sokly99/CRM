import { Injectable } from '@angular/core';
import { MOCK_CUSTOMERS } from './customer.mock';
import { Customer } from '../models/customers.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  // Get all customer cases
  getCustomers(): Observable<Customer[]> {
    return of(MOCK_CUSTOMERS);
  }
}
