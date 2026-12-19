import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';
import { UserService } from '../../../services/user-service';

interface IProfile {
  _id?: string;
  id?: string;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  image?: string | { url?: string };
}

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  authService = inject(AuthService);
  private userService = inject(UserService);
  private fb = inject(FormBuilder);

  user = signal<IProfile | null>(null);
  error = signal('');
  saveError = signal('');
  message = signal('');
  saving = signal(false);
  preview = signal('');

  private imageFile: File | null = null;

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    phone: [''],
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearImage());
  }

  async ngOnInit(): Promise<void> {
    await this.load();
  }

  async load() {
    this.error.set('');

    try {
      const result = await this.authService.getProfile();
      const me = (result?.data ?? null) as unknown as IProfile | null;

      if (!me) {
        this.error.set('Could not load your profile.');
        return;
      }

      this.user.set(me);
      this.resetForm();
    } catch (error: any) {
      this.error.set(error?.error?.message ?? 'Could not load your profile.');
    }
  }

  imageUrl() {
    const image = this.user()?.image;
    return this.preview() || (typeof image === 'string' ? image : (image?.url ?? ''));
  }

  onImageSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    (event.target as HTMLInputElement).value = '';
    if (!file) return;

    this.message.set('');

    if (!file.type.startsWith('image/')) {
      this.saveError.set('Please choose an image file.');
      return;
    }

    this.saveError.set('');
    this.clearImage();
    this.imageFile = file;
    this.preview.set(URL.createObjectURL(file));
  }

  hasChanges() {
    return this.form.dirty || !!this.preview();
  }

  resetForm() {
    this.clearImage();
    this.saveError.set('');
    this.form.reset({
      name: this.user()?.name ?? '',
      phone: this.user()?.phone ?? '',
    });
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const id = this.user()?._id ?? this.user()?.id;
    if (!id || this.saving()) return;

    const { name, phone } = this.form.getRawValue();
    const data = new FormData();

    data.append('name', name.trim());
    if (phone.trim()) data.append('phone', phone.trim());
    if (this.imageFile) data.append('image', this.imageFile);

    this.saving.set(true);
    this.saveError.set('');
    this.message.set('');

    try {
      await this.userService.updateUser(id, data);
      await this.load();
      this.message.set('Profile updated.');
    } catch (error: any) {
      this.saveError.set(error?.error?.message ?? 'Could not save your changes.');
    } finally {
      this.saving.set(false);
    }
  }

  private clearImage() {
    if (this.preview()) URL.revokeObjectURL(this.preview());
    this.preview.set('');
    this.imageFile = null;
  }
}
