import { Component, input, output } from '@angular/core';
import { LucideAngularModule, Trash2 } from 'lucide-angular';

@Component({
  selector: 'app-delete-lead-modal',
  imports: [LucideAngularModule],
  templateUrl: './delete-lead-modal.html',
  host: { '(document:keydown.escape)': 'cancel()' },
})
export class DeleteLeadModal {
  readonly leadName = input.required<string>();
  readonly deleting = input(false);
  readonly confirmed = output<void>();
  readonly closed = output<void>();

  readonly Trash2 = Trash2;

  cancel(): void {
    if (!this.deleting()) this.closed.emit();
  }
}