import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { LeadService } from '../../data-access/lead.service';
import { LeadDetailModel } from '../../models/lead-detail.model';

type LeadSettingsTab = 'detail' | 'contact' | 'activity' | 'task';

interface LeadTab {
  id: LeadSettingsTab;
  label: string;
  action?: string;
}

@Component({
  selector: 'app-lead-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './lead-detail.html',
})
export class LeadDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private leadService = inject(LeadService);

  readonly tabs: LeadTab[] = [
    { id: 'detail', label: 'Details' },
    { id: 'contact', label: 'Contacts', action: 'Add Contact' },
    { id: 'activity', label: 'Activities', action: 'Add Activity' },
    { id: 'task', label: 'Tasks', action: 'Add Task' },
  ];

  activeTab = signal<LeadSettingsTab>('detail');
  current = computed(() => this.tabs.find(t => t.id === this.activeTab())!);

  lead = signal<LeadDetailModel | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.loadDetail();
  }

  loadDetail(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id) {
      this.error.set('Invalid lead ID.');
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.leadService
      .getDetail(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: result => this.lead.set(result),
        error: err => {
          console.error('getDetail failed:', err);
          this.error.set('Failed to load lead detail.');
        },
      });
  }

  runAction(): void {
    // TODO: open the add form for the current tab
    console.log('Action:', this.current().action);
  }
}