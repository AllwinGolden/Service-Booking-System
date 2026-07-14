import { Routes } from '@angular/router';
import { AcRepairComponent } from './ac-repair/ac-repair.component';
import { ElectricalComponent } from './electrical/electrical.component';
import { HomeCleaningComponent } from './home-cleaning/home-cleaning.component';
import { MyBookingsComponent } from './my-bookings/my-bookings.component';
import { PestControlComponent } from './pest-control/pest-control.component';
import { PlumbingComponent } from './plumbing/plumbing.component';
import { ProviderDashboardComponent } from './provider-dashboard/provider-dashboard.component';
import { ServiceListComponent } from './service-list/service-list.component';

import { HomeComponent } from './home/home.component';
import { MainComponent } from './main/main.component';
import { UserRegisterComponent } from './user-register/user-register.component';
import { ServicepersonRegisterComponent } from './serviceperson-register/serviceperson-register.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'main',
        pathMatch:'full'
    
    },
    {
        path:'main',
        component:MainComponent
    },
    {
        path:'user-register',
        component:UserRegisterComponent
    },
    {
        path:'serviceperson-register',
        component:ServicepersonRegisterComponent
    },
    {
        path:'home',
        component:HomeComponent
    },

    {
        path:'ac-repair',
        component:AcRepairComponent
    },
   
    {
        path:'electrical',
        component:ElectricalComponent
    },
    {
        path:'home-cleaning',
        component:HomeCleaningComponent
    },
    {
        path:'my-bookings',
        component:MyBookingsComponent
    },
    {
        path:'pest-control',
        component:PestControlComponent
    },
    {
        path:'plumbing',
        component:PlumbingComponent
    },
    {
        path:'provider-dashboard',
        component:ProviderDashboardComponent
    },
    {
        path:"service-list",
        component:ServiceListComponent
    }
];
