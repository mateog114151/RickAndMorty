import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CharactersService } from './services/characters.service';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [CharactersService]
})
export class CoreModule {}
