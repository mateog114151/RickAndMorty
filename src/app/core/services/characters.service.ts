import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Character, ApiResponse } from '../models/character.model';
import { environment } from '../../../environments/environment';

// @Injectable indica que este servicio puede ser inyectado
// en cualquier componente o módulo que lo necesite.
// 'providedIn: root' lo registra de forma global en la app.
@Injectable({
  providedIn: 'root'
})
export class CharactersService {

  // Tomamos la URL base desde el archivo de environment
  // así si cambia la API, solo se edita en un solo lugar
  private apiUrl = environment.apiUrl;

  // HttpClient se inyecta para poder hacer peticiones HTTP (GET, POST, etc.)
  constructor(private http: HttpClient) {}

  // Obtiene todos los personajes de la página indicada.
  // La API devuelve 20 personajes por página.
  // Retorna un Observable con el objeto ApiResponse (info + results)
  getAll(page: number = 1): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/character?page=${page}`);
  }

  // Obtiene un solo personaje por su ID numérico.
  // Retorna un Observable con el objeto Character
  getById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/character/${id}`);
  }
}
