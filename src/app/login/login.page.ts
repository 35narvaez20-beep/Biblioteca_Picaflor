
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonContent,
  IonInput,
  IonButton,
  IonSpinner
} from '@ionic/angular';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonInput,
    IonButton,
    IonSpinner
  ]
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  login = '';
  passwd = '';
  error = '';
  cargando = false;

  async ingresar(): Promise<void> {
    this.error = '';

    if (!this.login.trim() || !this.passwd) {
      this.error = 'Ingresa tu usuario y contraseña.';
      return;
    }

    this.cargando = true;

    try {
      await this.auth.iniciarSesion(
        this.login.trim(),
        this.passwd
      );

      await this.router.navigateByUrl('/folder/Prestamos', {
        replaceUrl: true
      });

    } catch (error: unknown) {

      if (error instanceof HttpErrorResponse) {
        console.error('ERROR HTTP:', error);
        console.error('RESPUESTA DEL SERVIDOR:', error.error);

        if (error.status === 0) {
          this.error = 'No hay conexión con el servidor. Verifica la red, IP y permisos HTTP del APK.';
        } else {
          const mensaje = error.error?.mensaje || error.error?.message;
          this.error = mensaje
            ? `Error ${error.status}: ${mensaje}`
            : `Error HTTP ${error.status}: ${error.statusText}`;
        }

      } else if (error instanceof Error) {
        this.error = error.message;

      } else {
        this.error = 'Error desconocido al iniciar sesión.';
      }

    } finally {
      this.cargando = false;
    }
  }
}
