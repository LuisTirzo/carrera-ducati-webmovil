import { Injectable } from '@angular/core';

export interface RegistroUser {
  id_usuario: string;
  first_name: string;
  last_name: string;
  curp: string;
  rfc: string;
  email: string;
  password: string;
  confirmar_password: string;
  telefono: string;
  direccion: string;
  estado: string;
  ciudad: string;
  edad: number | null;
  grado_estudios: string;
  terminos_condiciones: boolean;
}

export interface PerfilUsuarioUI {
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  estado: string;
  ciudad: string;
  edad: number | null;

  // extras para UI
  codigo?: string;
  fecha_registro?: string; // ISO
  photoUrl?: string;
  rolEtiqueta?: string; // ej. "DOCENTE BUAP"
}

export type RegistroErrors = Partial<Record<keyof RegistroUser, string>>;

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

  /* =========================================================
     1) ESQUEMA (modelo base)
     ========================================================= */
  public esquemaUser(): RegistroUser {
    return {
      id_usuario: '',
      first_name: '',
      last_name: '',
      curp: '',
      rfc: '',
      email: '',
      password: '',
      confirmar_password: '',
      telefono: '',
      direccion: '',
      estado: '',
      ciudad: '',
      edad: null,
      grado_estudios: '',
      terminos_condiciones: false
    };
  }

  /* =========================================================
     2) VALIDACIÓN LÓGICA ESTRICTA
     ========================================================= */
  public validarUsuario(user: RegistroUser): RegistroErrors {
    const errors: RegistroErrors = {};

    // Expresiones regulares para control de caracteres raros y espacios
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    const regexAlfanumerico = /^[a-zA-Z0-9]+$/; // Cero espacios, cero caracteres raros
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- ID DE USUARIO (Alfanumérico, exactos 8 caracteres) ---
    if (!user.id_usuario) {
      errors.id_usuario = 'El ID de usuario es requerido.';
    } else if (user.id_usuario.length !== 8) {
      errors.id_usuario = 'El ID debe tener exactamente 8 caracteres.';
    } else if (!regexAlfanumerico.test(user.id_usuario)) {
      errors.id_usuario = 'El ID no debe tener espacios ni caracteres raros.';
    }

    // --- NOMBRE Y APELLIDOS (Solo texto) ---
    if (!user.first_name) {
      errors.first_name = 'El nombre es requerido.';
    } else if (!regexLetras.test(user.first_name)) {
      errors.first_name = 'El nombre solo puede contener letras.';
    }

    if (!user.last_name) {
      errors.last_name = 'Los apellidos son requeridos.';
    } else if (!regexLetras.test(user.last_name)) {
      errors.last_name = 'Los apellidos solo pueden contener letras.';
    }

    // --- CURP (Alfanumérico, exactos 18 caracteres) ---
    if (!user.curp) {
      errors.curp = 'La CURP es requerida.';
    } else if (user.curp.length !== 18) {
      errors.curp = 'La CURP debe tener exactamente 18 caracteres.';
    } else if (!regexAlfanumerico.test(user.curp)) {
      errors.curp = 'La CURP solo puede contener letras y números.';
    }

    // --- RFC (Alfanumérico, 12 o 13 caracteres) ---
    if (!user.rfc) {
      errors.rfc = 'El RFC es requerido.';
    } else if (user.rfc.length < 12 || user.rfc.length > 13) {
      errors.rfc = 'El RFC debe tener 12 o 13 caracteres.';
    } else if (!regexAlfanumerico.test(user.rfc)) {
      errors.rfc = 'El RFC solo puede contener letras y números.';
    }

    // --- CORREO ---
    if (!user.email) {
      errors.email = 'El correo es requerido.';
    } else if (!regexEmail.test(user.email)) {
      errors.email = 'Ingresa un correo válido.';
    }

    // --- CONTRASEÑAS ---
    if (!user.password) {
      errors.password = 'La contraseña es requerida.';
    }
    if (!user.confirmar_password) {
      errors.confirmar_password = 'Debes confirmar tu contraseña.';
    } else if (user.password !== user.confirmar_password) {
      errors.confirmar_password = 'Las contraseñas no coinciden.';
    }

    // --- TELÉFONO ---
    if (!user.telefono) {
      errors.telefono = 'El teléfono es requerido.';
    }

    // --- DIRECCIÓN Y ESTADO ---
    if (!user.direccion) {
      errors.direccion = 'La dirección es requerida.';
    }

    if (!user.estado) {
      errors.estado = 'Selecciona un estado.';
    }

    // --- CIUDAD (Solo texto) ---
    if (!user.ciudad) {
      errors.ciudad = 'La ciudad es requerida.';
    } else if (!regexLetras.test(user.ciudad)) {
      errors.ciudad = 'La ciudad solo puede contener letras.';
    }

    // --- EDAD Y GRADO DE ESTUDIOS ---
    if (!user.edad) {
      errors.edad = 'Selecciona tu edad.';
    }

    if (!user.grado_estudios) {
      errors.grado_estudios = 'Selecciona un grado de estudios.';
    }

    // --- TÉRMINOS Y CONDICIONES ---
    if (!user.terminos_condiciones) {
      errors.terminos_condiciones = 'Debes aceptar los términos y condiciones.';
    }

    return errors;
  }
}
