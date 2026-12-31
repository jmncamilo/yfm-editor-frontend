import { Component, computed, ElementRef, signal, ViewChild } from '@angular/core';

interface MockCard {
  number: string;
  name: string;
}

@Component({
  selector: 'app-cards-page',
  styleUrl: './cards-page.component.css',
  templateUrl: './cards-page.component.html',
})
export class CardsPageComponent {
  protected readonly mockCards: MockCard[] = [
    { number: '001', name: 'Blue-Eyes White Dragon' },
    { number: '002', name: 'Mystical Elf' },
    { number: '003', name: 'Hitotsu-Me Giant' },
    { number: '004', name: 'Baby Dragon' },
    { number: '005', name: 'Ryu-Kishin' },
    { number: '006', name: 'Feral Imp' },
    { number: '007', name: 'Winged Dragon, Guardian of the Fortress #1' },
    { number: '008', name: 'Mushroom Man' },
    { number: '009', name: 'Shadow Specter' },
    { number: '010', name: 'Blackland Fire Dragon' },
    { number: '011', name: 'Sword Arm of Dragon' },
    { number: '012', name: 'Swamp Battleguard' },
    { number: '013', name: 'The 13th Grave' },
    { number: '014', name: 'Charubin the Fire Knight' },
    { number: '015', name: 'Flame Swordsman' },
    { number: '016', name: 'Time Wizard' },
    { number: '017', name: 'Right Leg of the Forbidden One' },
    { number: '018', name: 'Left Leg of the Forbidden One' },
    { number: '019', name: 'Right Arm of the Forbidden One' },
    { number: '020', name: 'Left Arm of the Forbidden One' },
    { number: '021', name: 'Exodia the Forbidden One' },
    { number: '022', name: 'Summoned Skull' },
  ];

  protected readonly searchTerm = signal('');
  protected readonly selectedCard = signal<MockCard | null>(null);
  protected readonly filteredCards = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();

    if (!query) {
      return this.mockCards;
    }

    return this.mockCards.filter(
      (card) => card.number.includes(query) || card.name.toLowerCase().includes(query),
    );
  });

  @ViewChild('cardForm') private cardForm?: ElementRef<HTMLFormElement>;

  protected updateSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }

  protected selectCard(card: MockCard): void {
    this.cardForm?.nativeElement.reset();
    this.selectedCard.set(card);
  }
}
