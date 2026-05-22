import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { FlowbiteService } from './core/service/flowbite.service';
import { initFlowbite } from 'flowbite';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('FreshCart');
  flowbiteService = inject(FlowbiteService)
  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }
}
