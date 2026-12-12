import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from './component/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from './component/users-dashboard/users-dashboard.component';
import { ProductsDashboardComponent } from './component/products-dashboard/products-dashboard.component';
import { FairsDashboardComponent } from './component/fairs-dashboard/fairs-dashboard.component';

const routes: Routes = [
  {
    path : '',  //base url
    component : HomeDashboardComponent
  },
  {
    path : 'home',  //base url/home
    component : HomeDashboardComponent
  },
  {
    path : 'users',  //base url/users
    component : UsersDashboardComponent
  },
   { 
    path : 'products',  //base url/products
    component : ProductsDashboardComponent
  },
   {
    path : 'fairs',  //base url/fairs
    component : FairsDashboardComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
