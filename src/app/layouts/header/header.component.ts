import {Component, HostListener, OnInit} from '@angular/core';
import {SucursalService} from '../../entities/sucursal/sucursal.service';
import {SucursalModel} from '../../entities/sucursal/sucursal.model';
import {Router, RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'jhi-header',
  templateUrl: 'header.component.html',
  imports: [
    RouterLink,
    FormsModule
  ],
  styleUrl: 'header.scss'
})
export class HeaderComponent implements OnInit {

  sucursales: SucursalModel[] = [];
  sucursalSeleccionada: SucursalModel | null = null;

  search?: string;

  isHeaderHidden = false;
  lastScrollTop = 0;

  constructor(
    private sucursalService: SucursalService,
    private router: Router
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

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop === 0) {
      this.isHeaderHidden = false;
    } else if (scrollTop > this.lastScrollTop) {
      this.isHeaderHidden = false;
    } else {
      this.isHeaderHidden = true;
    }
    this.lastScrollTop = scrollTop;
  }

  onSearch(): void {
    if (this.search) this.router.navigate(['search'], { queryParams: { q: this.search } });
  }

}
