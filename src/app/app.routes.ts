import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';

export const routes: Routes = [
    { path:'', redirectTo:'home', pathMatch:'full'},
    {
        path:'home', component:Home
    },
    {
        path:'about', component:About
    },
    {
        path:'contact', component:Contact
    },
    {
        path:'service', component:Service
    }
];
