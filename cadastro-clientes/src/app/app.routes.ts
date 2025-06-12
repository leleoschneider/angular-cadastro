import { Routes } from '@angular/router';

export const routes: Routes = [
{
    path: '',
    redirectTo: '/admin/dashboard',
    pathMatch: 'full'
},

{
    path: 'admin/dashboard',
    loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(page => page.DashboardComponent),
    title: 'Admin > Dashboard'
},

{
    path: 'admin/cadastro-usuario',
    loadComponent: () => import('./pages/admin/cadastro-usuario/cadastro-usuario.component').then(page => page.CadastroUsuarioComponent),
    title: 'Admin > Cadastro Usuários'
},

{
    path: 'admin/filtra-usuarios',
    loadComponent: () => import('./pages/admin/filtra-usuarios/filtra-usuarios.component').then(page => page.FiltraUsuariosComponent),
    title: 'Admin > Filtro de Usuários'
},

{
    path:'admin/edit-user',
    loadComponent: () => import('./pages/admin/cadastro-usuario/cadastro-usuario.component').then(page => page.CadastroUsuarioComponent),
    title:'Admin > Edição de Usuários'
},

];
