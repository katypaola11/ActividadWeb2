import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Producto } from './producto';


@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent implements OnInit {

  pro: Producto[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get<Producto[]>('assets/celulares.json')
      .subscribe(data => this.pro = data);
  }

  // Función para manejar el clic del botón "Agregar al carrito"
  agregarAlCarrito(produto: Producto) {
    console.log('Produto seleccionado:', produto);
    // Navegar a la página de error 404
    this.router.navigate(['/carrito-no-disponible']);
  }
}