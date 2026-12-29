import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ChevronDown, LucideAngularModule, Plus } from 'lucide-angular';
import { finalize } from 'rxjs';
import { ContactList } from '../../../contacts/pages/contact-list/contact-list';
import { LeadService } from '../../data-access/lead.service';
import { LeadDetailModel } from '../../models/lead-detail.model';

type LeadSettingsTab = 'detail' | 'contact' | 'activity' | 'task';

interface LeadTab {
  id: LeadSettingsTab;
  label: string;
  buttonLabel?: string;
  action?: string;
}

@Component({
  selector: 'app-lead-detail',
  imports: [DatePipe, RouterLink, ContactList, LucideAngularModule],
  templateUrl: './lead-detail.html',
})
export class LeadDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private leadService = inject(LeadService);

  // Icons used in the HTML
  readonly ChevronDown = ChevronDown;
  readonly Plus = Plus;

  readonly tabs: LeadTab[] = [
    { id: 'detail', label: 'Details' },
    { id: 'contact', label: 'Contacts', buttonLabel: 'Contact', action: 'Add Contact' },
    { id: 'activity', label: 'Activities', buttonLabel: 'Activity', action: 'Add Activity' },
    { id: 'task', label: 'Tasks', buttonLabel: 'Task', action: 'Add Task' },
  ];

  activeTab = signal<LeadSettingsTab>('detail');
  current = computed(() => this.tabs.find(t => t.id === this.activeTab())!);
  showActionMenu = signal(false);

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
    this.showActionMenu.set(false);
    // TODO: open the add form for the current tab
    console.log('Action:', this.current().action);
  }
}