import { Component, computed, signal, viewChild } from '@angular/core';
import { CaseType } from './components/case-type/case-type';
import { CaseNumberFormat } from './components/case-number-format/case-number-format';
import { NgClass } from '@angular/common';

const TABS = [
  {
    id: 'case-type',
    label: 'Case Type',
    action: 'Add Case Type',
  },
  {
    id: 'case-number-format',
    label: 'Case Number Format',
    action: 'Edit Format',
  }
] as const;

type CustomerSettingsTab =  (typeof TABS)[number]['id'];
@Component({
  selector: 'app-customer-settings',
  imports: [CaseType, CaseNumberFormat, NgClass],
  templateUrl: './customer-settings.html',
  styleUrl: './customer-settings.css',
})
export class CustomerSettings {
  readonly tabs = TABS;
  activeTab = signal<CustomerSettingsTab>('case-type');
  current = computed(() => TABS.find(t => t.id === this.activeTab())!);

  private caseType = viewChild(CaseType);
  private caseNumberFormat = viewChild(CaseNumberFormat);
  runAction(): void {
    // Replace with your real logic for each tab
    console.log(this.current().action);
  }
}
