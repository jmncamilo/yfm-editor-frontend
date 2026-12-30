import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the home page', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.game-logo')?.getAttribute('src')).toBe('images/brand-fm.png');
    expect(compiled.querySelector('.game-logo')?.getAttribute('alt')).toBe(
      'Yu-Gi-Oh! Forbidden Memories',
    );
    expect(compiled.querySelectorAll('.source-card')).toHaveLength(2);
  });

  it('should update the visual source selection', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();

    const cards = fixture.nativeElement.querySelectorAll(
      '.source-card',
    ) as NodeListOf<HTMLButtonElement>;
    cards[1].click();
    fixture.detectChanges();

    expect(cards[0].getAttribute('aria-pressed')).toBe('false');
    expect(cards[1].getAttribute('aria-pressed')).toBe('true');
  });

  it('should render the cards page inside the module layout', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    await TestBed.inject(Router).navigateByUrl('/cards');
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-main-layout')).not.toBeNull();
    expect(compiled.querySelector('app-cards-page')).not.toBeNull();
    expect(compiled.querySelector('.brand-logo')?.getAttribute('src')).toBe('images/brand-fm.png');
    expect(compiled.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('Cards');
    expect(
      Array.from(compiled.querySelectorAll('.module-navigation')).map((navigation) =>
        Array.from(navigation.querySelectorAll('.module-link')).map((link) =>
          link.textContent?.trim(),
        ),
      ),
    ).toEqual([
      ['Cards', 'Drops', 'Decks'],
      ['Equips', 'Traps', 'Magics'],
    ]);
    expect(compiled.textContent).toContain('No card data to display yet.');
  });
});
