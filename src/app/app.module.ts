import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LayoutComponent } from './admin/layout/layout.component';
import { ProductListComponent } from './admin/product-list/product-list.component';
import { ProductFormComponent } from './admin/product-form/product-form.component';
import { ProductViewComponent } from './admin/product-view/product-view.component';
import { HttpClientModule } from '@angular/common/http';
import { AdminHomeComponent } from './admin/admin-home/admin-home.component';
import { AdminAboutComponent } from './admin/admin-about/admin-about.component';
import { AdminNavbarComponent } from './admin/admin-navbar/admin-navbar.component';
import { UserListComponent } from './admin/users/user-list/user-list.component';
import { UserFormComponent } from './admin/users/user-form/user-form.component';
import { UserDetailsComponent } from './admin/users/user-details/user-details.component';
import { UserComponent } from './admin/users/user/user.component';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { OrderListComponent } from './orders/order-list/order-list.component';
import { OrderFormComponent } from './orders/order-form/order-form.component';
import { OrderViewComponent } from './orders/order-view/order-view.component';
import { OrderComponent } from './orders/order/order.component';
import { GuardComponent } from './admin/adminLogin/guard/guard.component';
import { LoginComponent } from './admin/adminLogin/login/login.component';
import { LandingComponent } from './website/landing/landing.component';
import { ViewComponent } from './website/view/view.component';

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    ProductListComponent,
    ProductFormComponent,
    ProductViewComponent,
    AdminHomeComponent,
    AdminAboutComponent,
    AdminNavbarComponent,
    UserListComponent,
    UserFormComponent,
    UserDetailsComponent,
    UserComponent,
    HomeComponent,
    AboutComponent,
    OrderListComponent,
    OrderFormComponent,
    OrderViewComponent,
    OrderComponent,
    GuardComponent,
    LoginComponent,
    LandingComponent,
    ViewComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
