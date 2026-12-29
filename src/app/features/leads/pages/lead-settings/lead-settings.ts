import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChevronDown, Plus, LucideAngularModule ,ArrowLeft} from 'lucide-angular';
import { LeadIndustries } from './lead-industries/lead-industries';
import { LeadSources } from './lead-sources/lead-sources';
import { LeadStatuses } from './lead-statuses/lead-statuses';

type LeadSettingsTab = 'industries' | 'sources' | 'statuses';

@Component({
  selector: 'app-lead-settings',
  standalone: true,
  imports: [
    RouterLink,
    LeadIndustries,
    LeadSources,
    LeadStatuses,
    LucideAngularModule,
  ],
  templateUrl: './lead-settings.html',
})
export class LeadSettings {
  readonly Plus = Plus;
  readonly ChevronDown = ChevronDown;
  readonly ArrowLeft = ArrowLeft;

  activeTab = signal<LeadSettingsTab>('industries');
  showActionMenu = signal(false);

  pageTitle = computed(() => {
    switch (this.activeTab()) {
      case 'industries':
        return 'Industries';
      case 'sources':
        return 'Lead Sources';
      case 'statuses':
        return 'Lead Statuses';
    }
  });

  actionLabel = computed(() => {
    switch (this.activeTab()) {
      case 'industries':
        return 'Industry';
      case 'sources':
        return 'Lead Source';
      case 'statuses':
        return 'Lead Status';
    }
  });

  toggleActionMenu(): void {
    this.showActionMenu.update(value => !value);
  }

  openCreate(): void {
    this.showActionMenu.set(false);

    switch (this.activeTab()) {
      case 'industries':
        console.log('Create Industry');
        break;
      case 'sources':
        console.log('Create Source');
        break;
      case 'statuses':
        console.log('Create Status');
        break;
    }
  }
}