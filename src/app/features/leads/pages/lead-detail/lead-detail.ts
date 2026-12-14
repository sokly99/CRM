import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
type LeadSettingsTab =  'detail' | 'contact' | 'activity' | 'task';
@Component({
  selector: 'app-lead-detail',
  imports: [],
  templateUrl: './lead-detail.html',
  styleUrl: './lead-detail.css',
})
export class LeadDetail {
  activeTab = signal<LeadSettingsTab>('detail');
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log('Lead ID:', id);
  }
}
