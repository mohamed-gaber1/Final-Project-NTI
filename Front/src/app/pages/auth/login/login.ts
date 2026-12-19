import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  error = signal('');
  loading = signal(false);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set('');

    try {
      const result = await this.authService.login({
        email: this.form.value.email!,
        password: this.form.value.password!,
      });
      console.log(result);
      this.router.navigate([this.authService.isAdmin() ? '/admin/dashboard' : '/home']);
    } catch (error: any) {
      this.error.set(
        error?.error?.message ?? error?.error?.errors?.[0]?.msg ?? 'Login failed, check your email and password.'
      );
    } finally {
      this.loading.set(false);
    }
  }
}
