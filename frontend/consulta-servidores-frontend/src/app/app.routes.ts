import { Routes } from '@angular/router';
import { ServidoresComponent } from './pages/servidores/servidores.component';

export const routes: Routes = [
  { path: '', redirectTo: 'servidores', pathMatch: 'full' },
  { path: 'servidores', component: ServidoresComponent },
];
