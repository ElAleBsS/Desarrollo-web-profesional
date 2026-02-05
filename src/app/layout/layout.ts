import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Breadcrumb } from '../component/shared/breadcrumb/breadcrumb';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, FormsModule, Breadcrumb],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  quickQuery = '';
  constructor(private router: Router) {}

  goSearch(): void{
    const q = (this.quickQuery || '').trim();
    this.router.navigate(['/busqueda'], {queryParams: { q }});
  }

}