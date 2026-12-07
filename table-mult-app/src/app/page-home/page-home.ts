import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page-home',
  imports: [FormsModule],
  templateUrl: './page-home.html',
  styleUrl: './page-home.css',
})
export class PageHome {
  protected readonly factorA = signal<number>(1);
  protected readonly factorB = signal<number>(1);
  protected readonly product = computed(() => this.factorA() * this.factorB());
}
