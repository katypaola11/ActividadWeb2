import { Component } from '@angular/core';
import { ProdutosComponent } from "../../components/produtos/produtos.component";


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ProdutosComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {

}
