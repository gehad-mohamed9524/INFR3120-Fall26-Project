import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Create } from './create/create';
import { Groups } from './groups/groups';
import { Edit } from './edit/edit';

// Routes for the Study Circle pages
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'create', component: Create },
  { path: 'groups', component: Groups },
  { path: 'edit/:id', component: Edit }
];
