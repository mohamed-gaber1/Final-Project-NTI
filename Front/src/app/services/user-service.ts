import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { environment } from '../../environments/environment';
import { AuthService } from './auth-service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  // ASSUMPTION: confirm this path against the backend user routes
  private apiLink = `${environment.apiUrl}/users`;

  // Get all users (same auth header approach as AuthService.getProfile)
  async getUsers() {
    return await firstValueFrom(
      this.http.get<any>(this.apiLink, {
        headers: { Authorization: `Bearer ${this.authService.getToken()}` },
      })
    );
  }

  // Update a user (multipart, so the image can be sent with the fields)
  async updateUser(id: string, data: FormData) {
    return await firstValueFrom(
      this.http.patch<any>(`${this.apiLink}/${id}`, data, {
        headers: { Authorization: `Bearer ${this.authService.getToken()}` },
      })
    );
  }
}
