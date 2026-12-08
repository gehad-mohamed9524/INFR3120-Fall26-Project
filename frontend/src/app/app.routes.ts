
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Create } from './create/create';
import { Groups } from './groups/groups';
import { Edit } from './edit/edit';
import { Login } from './login/login';
import { Register } from './register/register';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'create', component: Create, canActivate: [authGuard] },
  { path: 'groups', component: Groups },
  { path: 'edit/:id', component: Edit, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register }
];
