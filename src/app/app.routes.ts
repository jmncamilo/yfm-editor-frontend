import { Routes } from '@angular/router';
import { CardsPageComponent } from './features/cards/cards-page.component';
import { MainLayoutComponent } from './features/main-layout/main-layout.component';
import { HomePageComponent } from './features/home/home-page.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: HomePageComponent,
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [{ path: 'cards', component: CardsPageComponent }],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
