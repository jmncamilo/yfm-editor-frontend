import { Component, computed, ElementRef, signal, ViewChild } from '@angular/core';

interface CardNameResponseDto {
  id: number;
  name: string;
}

@Component({
  selector: 'app-cards-page',
  styleUrl: './cards-page.component.css',
  templateUrl: './cards-page.component.html',
})
export class CardsPageComponent {
  protected readonly mockCards: CardNameResponseDto[] = [
    { id: 1, name: 'Blue-Eyes White Dragon' },
    { id: 2, name: 'Mystical Elf' },
    { id: 3, name: 'Hitotsu-Me Giant' },
    { id: 4, name: 'Baby Dragon' },
    { id: 5, name: 'Ryu-Kishin' },
    { id: 6, name: 'Feral Imp' },
    { id: 7, name: 'Winged Dragon, Guardian of the Fortress #1' },
    { id: 8, name: 'Mushroom Man' },
    { id: 9, name: 'Shadow Specter' },
    { id: 10, name: 'Blackland Fire Dragon' },
    { id: 11, name: 'Sword Arm of Dragon' },
    { id: 12, name: 'Swamp Battleguard' },
    { id: 13, name: 'The 13th Grave' },
    { id: 14, name: 'Charubin the Fire Knight' },
    { id: 15, name: 'Flame Swordsman' },
    { id: 16, name: 'Time Wizard' },
    { id: 17, name: 'Right Leg of the Forbidden One' },
    { id: 18, name: 'Left Leg of the Forbidden One' },
    { id: 19, name: 'Right Arm of the Forbidden One' },
    { id: 20, name: 'Left Arm of the Forbidden One' },
    { id: 21, name: 'Exodia the Forbidden One' },
    { id: 22, name: 'Summoned Skull' },
  ];

  protected readonly searchTerm = signal('');
  protected readonly selectedCard = signal<CardNameResponseDto | null>(null);
  protected readonly filteredCards = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();

    if (!query) {
      return this.mockCards;
    }

    return this.mockCards.filter((card) =>
      `${this.formatCardId(card.id)} ${card.name}`.toLowerCase().includes(query),
    );
  });

  @ViewChild('cardForm') private cardForm?: ElementRef<HTMLFormElement>;

  protected formatCardId(id: number): string {
    return id.toString().padStart(3, '0');
  }

  protected updateSearch(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm.set(event.target.value);
    }
  }

  protected selectCard(card: CardNameResponseDto): void {
    this.cardForm?.nativeElement.reset();
    this.selectedCard.set(card);
  }
}
