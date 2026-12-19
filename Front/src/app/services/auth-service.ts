import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { IApiResponse, IAuthPayload, IUser } from '../models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private apiLink = `${environment.apiUrl}/auth`;

  // Login
  async login(credentials: { email: string; password: string }) {
    const response = await firstValueFrom(
      this.http.post<
        IApiResponse<{ user: IUser }> & { token: string }
      >(`${this.apiLink}/login`, credentials)
    );

    if (response.token) {
      localStorage.setItem('token', response.token);
    }

    return response;
  }

  // Register
  async register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    image?: File;
  }) {
    const formData = new FormData();

    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('password', data.password);

    if (data.phone) {
      formData.append('phone', data.phone);
    }

    if (data.image) {
      formData.append('image', data.image);
    }

    return await firstValueFrom(
      this.http.post<IApiResponse<{ user: IUser }>>(
        `${this.apiLink}/register`,
        formData
      )
    );
  }

  // Verify Email OTP
  async verifyOTP(email: string, otp: string) {
    return await firstValueFrom(
      this.http.post<IApiResponse<{ user: IUser }>>(
        `${this.apiLink}/verify-otp`,
        { email, otp }
      )
    );
  }

  // Forgot Password
  async forgotPassword(email: string) {
    return await firstValueFrom(
      this.http.post<IApiResponse<null>>(
        `${this.apiLink}/forgot-password`,
        { email }
      )
    );
  }

  // Reset Password
  async resetPassword(
    email: string,
    otp: string,
    newPassword: string
  ) {
    return await firstValueFrom(
      this.http.post<IApiResponse<{ user: IUser }>>(
        `${this.apiLink}/reset-password`,
        { email, otp, newPassword }
      )
    );
  }

  // Get Profile
  async getProfile() {
    return await firstValueFrom(
      this.http.get<IApiResponse<IUser>>(
        `${environment.apiUrl}/users/me`,
        {
          headers: {
            Authorization: `Bearer ${this.getToken()}`
          }
        }
      )
    );
  }

  // Get Token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Decode JWT Payload
  getPayloadFromToken(): IAuthPayload | null {
    const token = this.getToken();

    if (!token) return null;

    const payload = token.split('.')[1];

    if (!payload) return null;

    try {
      const normalized = payload
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const padded = normalized.padEnd(
        normalized.length + ((4 - (normalized.length % 4)) % 4),
        '='
      );

      return JSON.parse(atob(padded)) as IAuthPayload;

    } catch {
      return null;
    }
  }

  // Check Login
  isLogged(): boolean {
    const payload = this.getPayloadFromToken();

    if (!payload) return false;

    if (payload.exp && payload.exp * 1000 < Date.now()) {
      this.logout();
      return false;
    }

    return true;
  }

  // Check Admin
  isAdmin(): boolean {
    return this.getPayloadFromToken()?.role === 'admin';
  }

  // Logout
  logout(): void {
    localStorage.removeItem('token');
  }
}
