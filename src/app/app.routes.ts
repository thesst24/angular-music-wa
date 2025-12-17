import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Discover } from './pages/discover/discover';
import { Albums } from './pages/albums/albums';
import { Artists } from './pages/artists/artists';

export const routes: Routes = [
    {path:'', redirectTo: 'home',pathMatch: 'full'},
    {path:'home',component: Home},
    {path:'discover', component: Discover},
    {path:'albums',component:Albums},
    {path:'artist',component:Artists}
];
