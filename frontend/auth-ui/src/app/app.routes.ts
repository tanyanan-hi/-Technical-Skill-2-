import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { authGuard } from './guards/auth-guard';
import { Dashboard } from './pages/dashboard/dashboard';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  { path: 'register', 
    component: RegisterComponent 
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];