import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProdutosComponent } from './components/produtos/produtos.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { LoginComponent } from './components/login/login.component';
import { RegistroUsuarioComponent } from './components/registro-usuario/registro-usuario.component';


import { loginGuard } from './guards/login.guard';
import { publicGuard } from './guards/public.guard';

export const routes: Routes = [

    { path: 'home', component: HomeComponent },
    { path: 'login', component: LoginComponent, canActivate: [publicGuard] },
    { path: 'registro', component: RegistroUsuarioComponent, canActivate: [publicGuard] },


    { path: 'productos', component: ProdutosComponent, canActivate: [loginGuard] },
    { path: 'nosotros', component: NosotrosComponent, canActivate: [loginGuard] },


    { path: '', redirectTo: '/home', pathMatch: 'full' },

    { path: '**', redirectTo: '/home' }
];
