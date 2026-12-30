import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the home page', async () => {
    const fixture = TestBed.createComponent(App);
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
    await fixture.whenStable();

    const cards = fixture.nativeElement.querySelectorAll('.source-card') as NodeListOf<HTMLButtonElement>;
    cards[1].click();
    fixture.detectChanges();

    expect(cards[0].getAttribute('aria-pressed')).toBe('false');
    expect(cards[1].getAttribute('aria-pressed')).toBe('true');
  });
});
