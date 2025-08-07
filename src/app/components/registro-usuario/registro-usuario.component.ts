import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

export interface Usuario {
  id?: number;
  nombre: string;
  profesion: string;
  fechaNacimiento: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-registro-usuario',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './registro-usuario.component.html',
  styleUrls: ['./registro-usuario.component.css']
})
export class RegistroUsuarioComponent {
  enviado: boolean = false;
  isLoading: boolean = false;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private http = inject(HttpClient);


  private API_URL = 'http://localhost:3000/usuarios';

  registroForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    profesion: ['', [Validators.required, Validators.minLength(2)]],
    fechaNacimiento: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  registrar() {
    if (this.registroForm.valid) {
      this.isLoading = true;


      const usuario: Usuario = {
        nombre: this.registroForm.value.nombre,
        profesion: this.registroForm.value.profesion,
        fechaNacimiento: this.registroForm.value.fechaNacimiento,
        email: this.registroForm.value.email,
        password: this.registroForm.value.password
      };

      console.log('Datos a enviar:', usuario);


      this.http.post<Usuario>(this.API_URL, usuario).subscribe({
        next: (response) => {
          console.log('Usuario registrado exitosamente:', response);
          this.enviado = true;
          this.isLoading = false;

          alert('¡Registro exitoso! Usuario guardado correctamente.');


          this.registroForm.reset();


          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          console.error('Error al registrar usuario:', error);
          this.isLoading = false;

          let errorMessage = 'Error al registrar usuario. ';

          if (error.status === 0) {
            errorMessage += 'Verifica que el servidor JSON esté corriendo.';
          } else if (error.status === 400) {
            errorMessage += 'Datos inválidos.';
          } else if (error.status === 500) {
            errorMessage += 'Error del servidor.';
          } else {
            errorMessage += 'Por favor, intenta nuevamente.';
          }

          alert(errorMessage);
        }
      });
    } else {

      this.registroForm.markAllAsTouched();
      console.log('Formulario inválido');
    }
  }

  // Métodos de utilidad para validaciones en el template
  isFieldValid(fieldName: string): boolean {
    const field = this.registroForm.get(fieldName);
    return field ? field.valid && field.touched : false;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registroForm.get(fieldName);
    return field ? field.invalid && field.touched : false;
  }

  getFieldError(fieldName: string): string {
    const field = this.registroForm.get(fieldName);

    if (field?.errors) {
      if (field.errors['required']) {
        return this.getFieldDisplayName(fieldName) + ' es obligatorio';
      }
      if (field.errors['email']) {
        return 'El formato del email es incorrecto';
      }
      if (field.errors['minlength']) {
        const minLength = field.errors['minlength'].requiredLength;
        return `${this.getFieldDisplayName(fieldName)} debe tener mínimo ${minLength} caracteres`;
      }
    }
    return '';
  }

  private getFieldDisplayName(fieldName: string): string {
    const displayNames: { [key: string]: string } = {
      'nombre': 'El nombre',
      'profesion': 'La profesión',
      'fechaNacimiento': 'La fecha de nacimiento',
      'email': 'El email',
      'password': 'La contraseña'
    };
    return displayNames[fieldName] || fieldName;
  }

}
