import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DealStage } from '../../models/deal.model';
import { DealService } from '../../data-access/deal.service';

@Component({
  selector: 'app-pipeline',
  standalone: true,
  imports: [RouterLink, DatePipe],
  templateUrl: './pipeline.html',
})
export class Pipeline {

  private dealService = inject(DealService);

  stages: { name: DealStage; dot: string }[] = [
    { name: 'Discovery', dot: 'bg-neutral-500' },
    { name: 'Proposal', dot: 'bg-purple-500' },
    { name: 'Negotiation', dot: 'bg-teal-500' },
    { name: 'Won', dot: 'bg-blue-500' },
    { name: 'Lost', dot: 'bg-red-500' },
  ];

  draggedId = signal<number | null>(null);
  overStage = signal<DealStage | null>(null);

  // One column per stage, with its deals and total value
  columns = computed(() =>
    this.stages.map(stage => {
      const deals = this.dealService.deals()
        .filter(d => d.stage === stage.name);

      return {
        ...stage,
        deals,
        total: deals.reduce((sum, d) => sum + d.value, 0),
      };
    })
  );

  dragStart(event: DragEvent, id: number) {
    event.dataTransfer?.setData('text/plain', String(id)); // Firefox needs this
    this.draggedId.set(id);
  }

  dragOver(event: DragEvent, stage: DealStage) {
    if (this.draggedId() === null) return;
    event.preventDefault(); // allows the drop
    this.overStage.set(stage);
  }

  drop(event: DragEvent, stage: DealStage) {
    event.preventDefault();
    const id = this.draggedId();
    if (id !== null) this.changeStage(id, stage);
    this.dragEnd();
  }

  dragEnd() {
    this.draggedId.set(null);
    this.overStage.set(null);
  }

  changeStage(id: number, stage: DealStage) {
    this.dealService.updateStage(id, stage);
  }

  initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2)
      .map(word => word[0]).join('').toUpperCase();
  }
}
