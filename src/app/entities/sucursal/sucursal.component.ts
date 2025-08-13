import {Component, OnInit} from '@angular/core';
import {SucursalService} from './sucursal.service';
import {SucursalModel} from './sucursal.model';

@Component({
  selector: 'app-sucursal',
  templateUrl: 'sucursal.component.html',
  standalone: true,
  imports: []
})
export class SucursalComponent implements OnInit {

  sucursales: SucursalModel[] = [];

  constructor(private sucursalService: SucursalService) {
  }

  ngOnInit(): void {
    this.sucursalService.query().subscribe(data => this.sucursales = data);
  }

}
