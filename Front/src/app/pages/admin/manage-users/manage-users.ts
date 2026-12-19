import { Component, computed, inject, signal } from '@angular/core';
import { UserService } from '../../../services/user-service';

interface IUserRow {
  _id?: string;
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
}

@Component({
  selector: 'app-manage-users',
  imports: [],
  templateUrl: './manage-users.html',
  styleUrl: './manage-users.css',
})
export class ManageUsers {
  private userService = inject(UserService);

  users = signal<IUserRow[]>([]);
  search = signal('');
  loading = signal(true);
  error = signal('');

  // Client-side filtering by name or email
  filteredUsers = computed(() => {
    const term = this.search().trim().toLowerCase();
    if (!term) return this.users();

    return this.users().filter((user) =>
      `${user.name ?? ''} ${user.email ?? ''}`.toLowerCase().includes(term)
    );
  });

  constructor() {
    this.load();
  }

  async load() {
    this.loading.set(true);
    this.error.set('');

    try {
      const response = await this.userService.getUsers();
      const data = response?.data ?? response?.Data;
      const list = Array.isArray(data) ? data : data?.users ?? response?.users;

      // Surface an unknown response shape instead of showing a false empty state
      if (!Array.isArray(list)) {
        this.error.set('The server returned an unexpected response.');
        return;
      }

      this.users.set(list);
    } catch (error: any) {
      const message = error?.error?.message ?? 'Could not load the users.';
      this.error.set(error?.status ? `${message} (status ${error.status})` : message);
    } finally {
      this.loading.set(false);
    }
  }
}
