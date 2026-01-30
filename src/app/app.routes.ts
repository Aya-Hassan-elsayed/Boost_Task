import { Routes } from '@angular/router';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
     {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
    {
        path:'home',
        loadComponent: ()=>
            import('./components/home/home').then(m=>m.Home),
    },
     {
        path:'data',
        canActivate:[roleGuard],
        loadComponent: ()=>
            import('./components/data/data').then(m=>m.Data),
    },

];
