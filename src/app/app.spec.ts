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
    expect(compiled.querySelectorAll('.card-row')).toHaveLength(22);
    expect(compiled.querySelector('.card-row')?.textContent?.trim()).toBe(
      '001 - Blue-Eyes White Dragon',
    );
    expect(compiled.querySelector('.editor-form')).toBeNull();
    expect(compiled.textContent).toContain('Select a card to start editing.');
  });

  it('should show a blank editor when a mock card is selected', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/cards');
    await fixture.whenStable();
    fixture.detectChanges();

    const cardRows = fixture.nativeElement.querySelectorAll(
      '.card-row',
    ) as NodeListOf<HTMLButtonElement>;
    cardRows[0].click();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.selected-card')?.textContent?.trim()).toBe(
      '001 - Blue-Eyes White Dragon',
    );
    expect(
      compiled.querySelectorAll('.editor-form input, .editor-form select, .editor-form textarea'),
    ).toHaveLength(12);
    expect(
      Array.from(
        compiled.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          '.editor-form input, .editor-form select, .editor-form textarea',
        ),
      ).every((control) => control.value === ''),
    ).toBe(true);

    const cardName = compiled.querySelector<HTMLInputElement>('.editor-form input[type="text"]');
    expect(cardName).not.toBeNull();
    cardName!.value = 'Temporary value';

    cardRows[1].click();
    fixture.detectChanges();

    expect(
      Array.from(
        compiled.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
          '.editor-form input, .editor-form select, .editor-form textarea',
        ),
      ).every((control) => control.value === ''),
    ).toBe(true);
  });

  it('should filter the mock card list by number or name', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/cards');
    await fixture.whenStable();
    fixture.detectChanges();

    const search = fixture.nativeElement.querySelector('.search-field input') as HTMLInputElement;
    search.value = 'wizard';
    search.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const cardRows = fixture.nativeElement.querySelectorAll('.card-row');
    expect(cardRows).toHaveLength(1);
    expect(cardRows[0].textContent?.trim()).toBe('016 - Time Wizard');
  });
});
