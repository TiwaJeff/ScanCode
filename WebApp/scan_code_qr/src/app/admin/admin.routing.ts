import { Routes } from '@angular/router';
import { AdminSkeleton } from './admin-skeleton/admin-skeleton';
import { ProduitsListe } from './produits/produits-liste/produits-liste';

export const routesAdmin: Routes = [
    {
        path: 'admin',
        component: AdminSkeleton,
        children: [
            {
                path: 'dashboard',
                loadComponent: () =>
                    import('./dashboard/dashboard').then((m) => m.DashboardComponent),
            },

            {
                path: 'produits',
                component: ProduitsListe
            },
           
        ],
    },
];
