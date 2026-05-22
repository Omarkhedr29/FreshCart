import { Component } from '@angular/core';
import { NavbarComponent } from "../../../shared/component/navbar/navbar.component";
import { FooterComponent } from "../../../shared/component/footer/footer.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-main-layout',
  imports: [NavbarComponent, FooterComponent, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.css',
})
export class MainLayoutComponent {}
