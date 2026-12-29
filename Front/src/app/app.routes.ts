import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { Profile } from './pages/auth/profile/profile';
import { Login } from './pages/auth/login/login';
import { Signup } from './pages/auth/signup/signup';
import { ConfirmEmail } from './pages/auth/confirm-email/confirm-email';
import { ForgetPassword } from './pages/auth/forget-password/forget-password';
import { ResetPassword } from './pages/auth/reset-password/reset-password';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { ManageProducts } from './pages/admin/manage-products/manage-products';
import { ManageUsers } from './pages/admin/manage-users/manage-users';
import { authGuard } from './guard/auth-guard';
import { homeGuard } from './guard/home-guard';
import { roleGuard } from './guard/role-guard';
import { Categories } from './pages/categories/categories';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'products', component: Products },
      { path: 'categories', component: Categories },
      { path: 'me', component: Profile, canActivate: [authGuard] },
      // Product pages are public; only the profile and admin areas need a login.
      { path: 'products/:id', component: ProductDetails },
    ],
  },
  {
    path: 'auth',
    component: AuthLayout,
    canActivate: [homeGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'signup', component: Signup },
      { path: 'confirm-email', component: ConfirmEmail },
      { path: 'forget-password', component: ForgetPassword },
      { path: 'reset-password', component: ResetPassword },
    ],
  },
  {
    path: 'admin',
    component: AdminLayout,
    data: { role: 'admin' },
    canActivate: [roleGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'products', component: ManageProducts },
      { path: 'manage-users', component: ManageUsers },
    ],
  },
  { path: '**', redirectTo: 'home' },
];
