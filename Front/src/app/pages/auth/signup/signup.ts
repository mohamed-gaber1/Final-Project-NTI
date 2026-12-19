import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  error = signal('');
  message = signal('');
  loading = signal(false);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.message.set('');

    try {
      const result = await this.authService.register({
        name: this.form.value.name!,
        email: this.form.value.email!,
        phone: this.form.value.phone!,
        password: this.form.value.password!,
      });
      console.log(result);
      this.message.set('Account created. Check your email to confirm it, then log in.');
      this.router.navigate(['/auth/confirm-email']);
    } catch (error: any) {
      this.error.set(
        error?.error?.message ?? error?.error?.errors?.[0]?.msg ?? 'Could not create the account.'
      );
    } finally {
      this.loading.set(false);
    }
  }
}
