// ================================================
// Interfaz que representa un personaje de la API
// de Rick and Morty. Cada propiedad corresponde
// a un campo que devuelve el JSON de la API.
// ================================================

export interface CharacterOrigin {
  name: string; // Nombre del lugar de origen
  url: string;  // URL con detalle del origen
}

export interface CharacterLocation {
  name: string; // Nombre de la última ubicación conocida
  url: string;  // URL con detalle de la ubicación
}

export interface Character {
  id: number;                           // Identificador único del personaje
  name: string;                         // Nombre del personaje
  status: 'Alive' | 'Dead' | 'unknown'; // Estado: vivo, muerto o desconocido
  species: string;                      // Especie (Human, Alien, etc.)
  type: string;                         // Sub-tipo o variante de especie
  gender: string;                       // Género del personaje
  origin: CharacterOrigin;              // Lugar de origen
  location: CharacterLocation;          // Última ubicación conocida
  image: string;                        // URL de la imagen del personaje
  episode: string[];                    // Lista de URLs de episodios en que aparece
  url: string;                          // URL del propio personaje en la API
  created: string;                      // Fecha de creación en la base de datos
}

// ================================================
// Interfaz para la respuesta paginada de la API.
// La API de Rick and Morty devuelve los resultados
// dentro de un objeto con 'info' y 'results'.
// ================================================
export interface ApiResponse {
  info: {
    count: number;        // Total de personajes disponibles
    pages: number;        // Total de páginas
    next: string | null;  // URL de la siguiente página (null si es la última)
    prev: string | null;  // URL de la página anterior (null si es la primera)
  };
  results: Character[];   // Array con los personajes de la página actual
}
