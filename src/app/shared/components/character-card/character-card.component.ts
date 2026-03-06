import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Character } from '../../../core/models/character.model';

@Component({
  selector: 'app-character-card',
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.scss']
})
export class CharacterCardComponent {
  @Input() character!: Character;
  @Output() cardClicked = new EventEmitter<Character>();

  onCardClick(): void {
    this.cardClicked.emit(this.character);
  }
}
