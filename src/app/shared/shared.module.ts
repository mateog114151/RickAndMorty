import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CharacterCardComponent } from './components/character-card/character-card.component';
import { CharacterModalComponent } from './components/character-modal/character-modal.component';

@NgModule({
  declarations: [
    CharacterCardComponent,
    CharacterModalComponent
  ],
  imports: [CommonModule],
  exports: [
    CharacterCardComponent,
    CharacterModalComponent
  ]
})
export class SharedModule {}
