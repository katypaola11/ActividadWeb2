import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Cliente {
  id?: number;
  nombre: string;
  apellido: string;
  direccion: string;
  email: string;
  profesion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private API_CLIENTES = "http://localhost:3000/usuarios";

  constructor(private http: HttpClient) {}

  guardarCliente(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.API_CLIENTES, cliente);
  }
}

