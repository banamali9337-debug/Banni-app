import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { Services } from './components/services/services';
import { ContactComponent } from './components/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent       
  },
  {
    path: 'services',
    component: Services
  },
  {
    path: 'contact',
    component: ContactComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];