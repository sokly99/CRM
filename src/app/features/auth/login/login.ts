import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" class="mx-auto mt-24 flex max-w-sm flex-col gap-4 p-6">
      <h1 class="text-2xl font-semibold">Sign in</h1>
      <input formControlName="email" type="email" placeholder="Email" class="rounded border p-2" />
      <input formControlName="password" type="password" placeholder="Password" class="rounded border p-2" />
      @if (error()) { <p class="text-sm text-red-600">{{ error() }}</p> }
      <button [disabled]="form.invalid || loading()" class="rounded bg-blue-600 p-2 text-white disabled:opacity-50">
        {{ loading() ? 'Signing in...' : 'Sign in' }}
      </button>
    </form>
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  error = signal('');
  loading = signal(false);
  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  submit() {
    this.loading.set(true);
    this.error.set('');
    const { email, password } = this.form.getRawValue();

    this.auth.login(email, password).subscribe({
      next: () => this.router.navigate(['/leads']),
      error: (e) => {
        this.loading.set(false);
        this.error.set(e.status === 401 ? 'Wrong email or password.' : 'Cannot reach the server.');
      },
    });
  }
}
