import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { AuthService } from '../app/core/auth.service';
import { JwtInterceptor } from './core/jwt.interceptor';
import { TokenRefreshInterceptor } from './core/token-refresh.interceptor';
import { AuthGuard } from './core/auth.guard';
import { RoleGuard } from './core/role.guard';
import { AuthInterceptor } from './core/auth.interceptor';
import { ReservaCheckoutComponent } from '../app/features/reservas/reserva-checkout.component';
import { ReservasListComponent } from '../app/features//reservas/reservas-list.component';
import { ConfirmDialogComponent } from './features/reservas/confirm-dialog.component'; 

@NgModule({
  declarations: [AppComponent, NavbarComponent,ReservaCheckoutComponent,
    ReservasListComponent,
    ConfirmDialogComponent],
  imports: [
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    MatToolbarModule, MatIconModule, MatButtonModule, MatSidenavModule, MatListModule,
    MatCardModule, MatDialogModule, MatSnackBarModule, MatTableModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule
  ],
  providers: [
    AuthService, AuthGuard, RoleGuard,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }, 
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor,multi: true}
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

