import { Component, signal } from '@angular/core';

type SourceOption = 'original' | 'custom';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {
  protected readonly selectedSource = signal<SourceOption>('original');

  protected selectSource(source: SourceOption): void {
    this.selectedSource.set(source);
  }
}
