import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: 'companies',
    loadChildren: () => import('./features/company/company.module')
      .then(m => m.CompanyModule)
  },
  { path: '', redirectTo: 'companies', pathMatch: 'full' }
];