import { Component, inject, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { NewHacker } from '../../models/hacker';
import { IpLookup } from '../../services/ip-lookup';

@Component({
  selector: 'app-hacker-form',
  imports: [ReactiveFormsModule],
  templateUrl: './hacker-form.html',
  styleUrl: './hacker-form.css',
})
export class HackerForm {
  private readonly ipLookup = inject(IpLookup);
  readonly hackerCreated = output<NewHacker>();

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly lookupCompleted = signal(false);

  private readonly ipv4Pattern =
    /^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)$/;

  protected readonly form = new FormGroup({
    ip: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(this.ipv4Pattern)]
    }),
    countryName: new FormControl('', { nonNullable: true }),
    regionName: new FormControl('', { nonNullable: true }),
    city: new FormControl('', { nonNullable: true })
  });

  protected lookup(): void {
    if (this.form.controls.ip.invalid || this.loading()) {
      this.form.controls.ip.markAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');
    this.lookupCompleted.set(false);
    this.form.patchValue({ countryName: '', regionName: '', city: '' });

    this.ipLookup.lookup(this.form.controls.ip.value.trim())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (hacker) => {
          this.form.patchValue(hacker);
          this.lookupCompleted.set(true);
        },
        error: (error: Error) => {
          this.errorMessage.set(error.message || 'La recherche a échoué.');
        }
      });
  }

  protected save(): void {
    if (this.form.invalid || !this.lookupCompleted() || this.loading()) {
      return;
    }

    this.hackerCreated.emit(this.form.getRawValue());
    this.reset();
  }

  protected reset(): void {
    this.form.reset();
    this.errorMessage.set('');
    this.lookupCompleted.set(false);
  }

  protected onIpChanged(): void {
    this.lookupCompleted.set(false);
    this.errorMessage.set('');
    this.form.patchValue({ countryName: '', regionName: '', city: '' });
  }
}
