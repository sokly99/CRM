import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-case-type',
  imports: [],
  templateUrl: './case-type.html',
  styleUrl: './case-type.css',
})
export class CaseType {
  showForm = signal(false);

  openCreate(): void {
    this.showForm.set(true);
  }
}
