import {Component} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {FooterComponent} from './layouts/footer/footer.component';
import {HeaderComponent} from './layouts/header/header.component';
import {IndexComponent} from './layouts/index/index.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent, HeaderComponent, IndexComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
