import { Component, computed, input, output } from '@angular/core';
import { Hacker } from '../../models/hacker';

@Component({
  selector: 'app-hacker-list',
  imports: [],
  templateUrl: './hacker-list.html',
  styleUrl: './hacker-list.css',
})
export class HackerList {
  readonly hackers = input.required<Hacker[]>();
  readonly hackerDeleted = output<string>();
  readonly hackersCleared = output<void>();

  protected readonly hackerCount = computed(() => this.hackers().length);

  protected remove(id: string): void {
    this.hackerDeleted.emit(id);
  }

  protected clear(): void {
    if (confirm('Supprimer tous les enregistrements ?')) {
      this.hackersCleared.emit();
    }
  }
}
