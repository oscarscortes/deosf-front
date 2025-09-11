import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {InventarioService} from '../inventario/inventario.service';
import {SucursalService} from '../sucursal/sucursal.service';
import {InventarioModel} from '../inventario/inventario.model';
import {ProductComponent} from '../../utils/components/product/product.component';

@Component({
  selector: 'app-search',
  templateUrl: 'search.component.html',
  imports: [
    ProductComponent
  ],
  styleUrl: 'search.component.scss'
})
export class SearchComponent implements OnInit {

  searchTerm?: string;
  products: InventarioModel[] = [];

  constructor(
    private router: ActivatedRoute,
    private inventarioService: InventarioService,
    private sucursalService: SucursalService
  ) {
  }

  ngOnInit(): void {

    this.router.queryParams.subscribe(params => {
      this.searchTerm = params['q'];
      if (this.searchTerm) {
        this.sucursalService.sucursalSeleccionada$.subscribe(seleccion => {
          if (seleccion && seleccion.id) {
            this.inventarioService.search(this.searchTerm!, seleccion.id).subscribe(results => {
              this.products = results;
            }, error => {
              this.products = [];
              console.error('Error fetching search results:', error);
            });
          }
        });
      }
    });

  }

}
