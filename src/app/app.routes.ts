import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Discover } from './pages/discover/discover';
import { Albums } from './pages/albums/albums';
import { Artists } from './pages/artists/artists';
import { AuthGuard } from './guards/auth-guard';
import { App } from './app';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';


export const routes: Routes = [
    {path:'', redirectTo: 'home',pathMatch: 'full'},
    {path:'login', component: Login},
    {path: 'register', component: Register},
    {path:'home',component: Home},
    {path:'discover', component: Discover},
    {path:'albums',component:Albums},
    {path:'artist',component:Artists}
];
