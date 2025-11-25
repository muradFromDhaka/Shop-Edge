import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './admin/layout/layout.component';
import { ProductFormComponent } from './admin/product-form/product-form.component';
import { ProductViewComponent } from './admin/product-view/product-view.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
import { AdminHomeComponent } from './admin/admin-home/admin-home.component';
import { AdminAboutComponent } from './admin/admin-about/admin-about.component';
import { UserComponent } from './admin/users/user/user.component';
import { UserListComponent } from './admin/users/user-list/user-list.component';
import { UserFormComponent } from './admin/users/user-form/user-form.component';
import { UserDetailsComponent } from './admin/users/user-details/user-details.component';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { OrderComponent } from './orders/order/order.component';
import { OrderListComponent } from './orders/order-list/order-list.component';
import { OrderFormComponent } from './orders/order-form/order-form.component';
import { OrderViewComponent } from './orders/order-view/order-view.component';
import { LoginComponent } from './admin/adminLogin/login/login.component';
import { LandingComponent } from './website/landing/landing.component';
import { ViewComponent } from './website/view/view.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'shop' },
  { path: 'shop', component: LandingComponent },
  { path: 'productView/:id', component: ViewComponent },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'layout',
    component: LayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      { path: 'home', component: AdminHomeComponent },
      { path: 'about', component: AdminAboutComponent },
      { path: 'list', component: ProductListComponent },
      { path: 'form', component: ProductFormComponent },
      { path: 'edit/:id', component: ProductFormComponent },
      { path: 'view/:id', component: ProductViewComponent },
    ],
  },

  {
    path: 'user',
    component: UserComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'userList' },
      { path: 'userList', component: UserListComponent },
      { path: 'userForm', component: UserFormComponent },
      { path: 'editUser/:id', component: UserFormComponent },
      { path: 'viewUser/:id', component: UserDetailsComponent },
    ],
  },

    {
    path: 'order',
    component: OrderComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'orderList' },
      { path: 'orderList', component: OrderListComponent },
      { path: 'orderForm', component: OrderFormComponent },
      { path: 'editForm/:id', component: OrderFormComponent },
      { path: 'viewOrder/:id', component: OrderViewComponent },
    ],
  },



  { path: '**', redirectTo: 'shop' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
