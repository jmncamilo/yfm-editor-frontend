import { Component } from '@angular/core';
import { HomePageComponent } from './features/home/home-page.component';

@Component({
  imports: [HomePageComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
