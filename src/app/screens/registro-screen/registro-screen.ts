import { Component, OnInit, inject } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { RegistroUser, RegistroErrors, UsuariosService } from '../../services/usuarios-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-screen',
  standalone: true,
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  public user!: RegistroUser;
  public errors: RegistroErrors = {};
  public isLoading = false;

  public hide_1 = true;
  public hide_confirm = true;
  public inputType_1: 'password' | 'text' = 'password';
  public inputType_confirm: 'password' | 'text' = 'password';

  public edades: Array<{ value: number }> = [];

  public gradosEstudio = [
    'Preparatoria',
    'Licenciatura',
    'Maestría',
    'Doctorado'
  ];

  public estadosRepublica = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Coahuila',
    'Colima',
    'Durango',
    'Estado de México',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'Michoacán',
    'Morelos',
    'Nayarit',
    'Nuevo León',
    'Oaxaca',
    'Puebla',
    'Querétaro',
    'Quintana Roo',
    'San Luis Potosí',
    'Sinaloa',
    'Sonora',
    'Tabasco',
    'Tamaulipas',
    'Tlaxcala',
    'Veracruz',
    'Yucatán',
    'Zacatecas'
  ];

  private readonly usuariosService = inject(UsuariosService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.user = this.usuariosService.esquemaUser();
    this.llenarArrayEdades();
  }

  private llenarArrayEdades(): void {
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  public soloTexto(event: Event, field: keyof RegistroUser): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');

    input.value = value;
    (this.user as any)[field] = value;
  }

  public soloAlfanumerico(event: Event, field: keyof RegistroUser, maxLength?: number): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^a-zA-Z0-9]/g, '');

    if (maxLength && value.length > maxLength) {
      value = value.substring(0, maxLength);
    }

    input.value = value;
    (this.user as any)[field] = value;
  }

  public soloAlfanumericoMayusculas(event: Event, field: keyof RegistroUser, maxLength: number): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

    if (value.length > maxLength) {
      value = value.substring(0, maxLength);
    }

    input.value = value;
    (this.user as any)[field] = value;
  }

  public terminosCondiciones(): void {
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    if (this.isLoading) return;

    this.errors = this.usuariosService.validarUsuario(this.user);

    if (Object.keys(this.errors).length > 0) {
      alert('Completa todos los campos obligatorios antes de registrarte.');
      return;
    }

    this.isLoading = true;

    console.log('Registro de usuario:', this.user);

    alert('Registro realizado correctamente.');

    this.isLoading = false;
  }

  public goLogin(): void {
    this.router.navigate(['']);
  }

  public showPassword(field: 'password' | 'confirm'): void {
    if (field === 'password') {
      this.hide_1 = !this.hide_1;
      this.inputType_1 = this.hide_1 ? 'password' : 'text';
    } else {
      this.hide_confirm = !this.hide_confirm;
      this.inputType_confirm = this.hide_confirm ? 'password' : 'text';
    }
  }
}
