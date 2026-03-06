import { Component, OnInit } from '@angular/core';
import { Character, ApiResponse } from '../core/models/character.model';
import { CharactersService } from '../core/services/characters.service';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.scss']
})
export class CharactersComponent implements OnInit {

  characters: Character[] = [];   // Array que almacena los personajes cargados
  selectedCharacter: Character | null = null; // Personaje seleccionado para el modal
  loading = true;    // Controla si se muestra el spinner de carga
  error = false;     // Controla si se muestra el mensaje de error

  // Inyectamos el servicio para poder llamar a la API
  constructor(private charactersService: CharactersService) {}

  // ngOnInit se ejecuta automáticamente cuando el componente se inicializa
  ngOnInit(): void {
    this.loadCharacters();
  }

  // Llama al servicio para obtener los personajes de la API
  loadCharacters(): void {
    this.loading = true;
    this.error = false;

    // subscribe() espera la respuesta del Observable
    // next: se ejecuta cuando la petición es exitosa
    // error: se ejecuta si hay algún fallo en la petición
    this.charactersService.getAll().subscribe({
      next: (response: ApiResponse) => {
        this.characters = response.results; // Guardamos el array de personajes
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  // Abre el modal asignando el personaje seleccionado
  openModal(character: Character): void {
    this.selectedCharacter = character;
  }

  // Cierra el modal limpiando el personaje seleccionado
  closeModal(): void {
    this.selectedCharacter = null;
  }
}
