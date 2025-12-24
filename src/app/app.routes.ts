import { Routes } from '@angular/router';
import { UserlistComponent } from './userlist/userlist.component';
import { AdduserComponent } from './adduser/adduser.component';
import { UpdateuserComponent } from './updateuser/updateuser.component';

export const routes: Routes = [
     { path: 'users', component: UserlistComponent },
  { path: 'add-user', component: AdduserComponent },
  { path: 'edit-user/:id', component:UpdateuserComponent }
];
