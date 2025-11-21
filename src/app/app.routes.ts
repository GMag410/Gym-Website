import { Routes } from '@angular/router';
import { Home } from './component/pages/home/home';
import { PlansComponent } from './component/pages/plans/plans';
import { About } from './component/pages/about/about';
import { Contact } from './component/pages/contact/contact';
import { Register } from './component/pages/register/register';
import { MoreInfo } from './component/pages/more-info/more-info';
import { Shop } from './component/pages/shop/shop';
import { AdminComponent } from './component/pages/admin/admin';
import { DeliveryDetails } from './component/pages/delivery-details/delivery-details';

export const routes: Routes = [
    {path: '', component: Home}, 
    {path:'pricing', component: PlansComponent}, 
    {path: 'about', component: About},
    {path: 'contact', component: Contact},
    {path: 'register', component: Register},
    {path: 'more-info', component: MoreInfo},
    {path: 'shop', component: Shop},
    {path:'admin' , component:AdminComponent},
    {path: 'delivery', component: DeliveryDetails},
    {path: '**', redirectTo:'', pathMatch: 'full'}, //fallback for unknown routes
];
