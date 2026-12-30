import { Component, computed, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChevronDown, Plus, LucideAngularModule ,ArrowLeft, Building2, CircleDot, Megaphone} from 'lucide-angular';
import { LeadIndustries } from './lead-industries/lead-industries';
import { LeadSources } from './lead-sources/lead-sources';
import { LeadStatuses } from './lead-statuses/lead-statuses';


const TABS = [
  { key: 'industries', label: 'Industry', icon: Building2, description: 'Manage the industries your leads belong to.' },
  { key: 'sources', label: 'Lead Source', icon: Megaphone, description: 'Manage where your leads come from.' },
  { key: 'statuses', label: 'Lead Status', icon: CircleDot, description: 'Manage the stages of your leads.' },
] as const;
type TabKey = (typeof TABS)[number]['key'];

// A tab that supports "Create" has this method
interface Creatable {
  openCreateModal?(): void;
}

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
  readonly tabs = TABS;
  readonly Plus = Plus;
  readonly ArrowLeft = ArrowLeft;

  readonly activeTab = signal<TabKey>('industries');
  readonly current = computed(() => TABS.find(t => t.key === this.activeTab())!);

  private readonly tabContent = viewChild<Creatable>('tabContent');

  openCreate(): void {
    this.tabContent()?.openCreateModal?.();
  }
}
