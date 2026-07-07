import {Routes} from '@angular/router';
import {authGuard} from './services/auth.guard';
import {courseResolver} from './courses/services/course.resolver';
import {confirmExitGuard} from './services/confirm-exit.guard';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
    {
        path: 'login',  
        loadComponent: () => import('./login/login.component').then(c => c.LoginComponent),
    },
    {
        path: 'about',
        loadComponent: () => import('./about/about.component').then(c => c.AboutComponent)
    },
     {
        path: 'courses',
        loadComponent: () => import('./courses/home/home.component').then(c => c.HomeComponent)
    }
];
