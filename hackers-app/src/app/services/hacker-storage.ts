import { Injectable, signal } from '@angular/core';
import { Hacker, NewHacker } from '../models/hacker';

@Injectable({
  providedIn: 'root'
})
export class HackerStorage {
  private readonly storageKey = 'hackers';
  private readonly _hackers = signal<Hacker[]>(this.load());
  readonly hackers = this._hackers.asReadonly();

  private load(): Hacker[] {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data === null) {
        return [];
      }

      const parsed: unknown = JSON.parse(data);
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed.filter((item): item is Hacker =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Record<string, unknown>)['id'] === 'string' &&
        typeof (item as Record<string, unknown>)['ip'] === 'string'
      );
    } catch {
      return [];
    }
  }

  private save(hackers: Hacker[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(hackers));
    this._hackers.set(hackers);
  }

  add(newHacker: NewHacker): Hacker {
    const hacker: Hacker = {
      ...newHacker,
      id: crypto.randomUUID()
    };

    this.save([...this._hackers(), hacker]);
    return hacker;
  }

  remove(id: string): void {
    this.save(this._hackers().filter((hacker) => hacker.id !== id));
  }

  clear(): void {
    this.save([]);
  }
}
