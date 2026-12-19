import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  error = signal('');
  message = signal('');
  loading = signal(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    otp: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    // Prefill the email when coming from the forget password page
    const email = history.state?.email;

    if (email) {
      this.form.patchValue({ email });
      this.message.set('If that email exists, a reset code has been sent.');
    }
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.message.set('');

    try {
      await this.authService.resetPassword(
        this.form.value.email!,
        this.form.value.otp!,
        this.form.value.password!
      );

      this.message.set('Password updated. You can log in now.');
      setTimeout(() => this.router.navigate(['/auth/login']), 1500);
    } catch (error: any) {
      this.error.set(error?.error?.message ?? 'Could not reset the password.');
    } finally {
      this.loading.set(false);
    }
  }
}
