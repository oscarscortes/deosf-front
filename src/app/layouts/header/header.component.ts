import {Component, OnInit} from '@angular/core';
import {SucursalService} from '../../entities/sucursal/sucursal.service';
import {SucursalModel} from '../../entities/sucursal/sucursal.model';

@Component({
  selector: 'jhi-header',
  templateUrl: 'header.component.html',
  styleUrl: 'header.scss'
})
export class HeaderComponent implements OnInit {

  sucursales: SucursalModel[] = [];
  sucursalSeleccionada: SucursalModel | null = null;

  constructor(
    private sucursalService: SucursalService
  ) {}

  ngOnInit(): void {
    this.findSucursales();
    this.sucursalService.sucursalSeleccionada$.subscribe(sucursalSeleccionada => {
      this.sucursalSeleccionada = sucursalSeleccionada;
    })
  }

  findSucursales(): void {
    this.sucursalService.query().subscribe(data => this.sucursales = data);

  }

  seleccionarSucursal(sucursal: SucursalModel): void {
    this.sucursalService.setSucursalSeleccionada(sucursal);
  }

}
