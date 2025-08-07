import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AutenticationService } from '../../servicios/autentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  usuario: string = '';
  password: string = '';
  error: string = '';

  constructor(private authServicio: AutenticationService, private router: Router) {}

  login = () => {
    this.error = ''; 

    if (!this.usuario || !this.password) {
      this.error = 'Por favor, completa todos los campos';
      return;
    }

    this.authServicio.login(this.usuario, this.password).subscribe(success => {
      if (success) {
        const redireccion = localStorage.getItem('redirectUrl') || '/productos';
        localStorage.removeItem('redirectUrl');
        this.router.navigateByUrl(redireccion);
      } else {
        this.error = "Usuario y contraseña incorrectos";
      }
    }, err => {
      this.error = 'Error en el servidor, intenta más tarde.';
      console.error(err);
    });
  }
}



