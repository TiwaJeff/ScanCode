
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { LoginComponent } from './pages/login/login';
import { ProduitsListe } from './admin/produits/produits-liste/produits-liste';
import { ProduitsAdd } from './admin/produits/produits-add/produits-add';

export const routes: Routes = [


  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'produits',
    component: ProduitsListe
  },
   
  {
    path: 'admin/produits/add',
    loadComponent: () =>
      import('./admin/produits/produits-add/produits-add').then((m) => m.ProduitsAdd)
  },

  {
    path: 'admin/produits/edit/:id',
    loadComponent: ()=>
      import('./admin/produits/produits-edit/produits-edit').then((m) => m.ProduitsEdit)
  },


  // Dashboard (protégé par un guard)
  /*{
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./admin/dashboard/dashboard').then((m) => m.DashboardComponent),
  },*/


  { path: '**', redirectTo: 'login' },
];
