import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, switchMap, mergeMap } from 'rxjs/operators';

export interface PokemonListItem {
  name: string;
  url: string;
  id?: number; // ID extraído de la URL usando map
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    back_default: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  // Ejemplo con MAP: Transforma la respuesta de la API
  getPokemonList(limit: number = 10, offset: number = 0): Observable<PokemonListResponse> {
    return this.http.get<PokemonListResponse>(
      `${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`
    ).pipe(
      // MAP: Transforma cada valor emitido
      map(response => ({
        ...response,
        results: response.results.map(pokemon => ({
          ...pokemon,
          // Extraemos el ID de la URL
          id: this.extractIdFromUrl(pokemon.url)
        }))
      }))
    );
  }

  // Ejemplo con SWITCHMAP: Cancela peticiones anteriores cuando llega una nueva
  getPokemonDetailsByName(name: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${name}`).pipe(
      // SWITCHMAP: Si llega una nueva petición, cancela la anterior
      map(pokemon => ({
        id: pokemon.id,
        name: pokemon.name,
        height: pokemon.height,
        weight: pokemon.weight,
        sprites: pokemon.sprites,
        types: pokemon.types
      }))
    );
  }

  // Ejemplo con SWITCHMAP: Obtener detalles de múltiples pokemon
  getPokemonDetailsWithSwitchMap(names: string[]): Observable<PokemonDetail[]> {
    return this.http.get<PokemonListResponse>(
      `${this.baseUrl}/pokemon?limit=${names.length}`
    ).pipe(
      // SWITCHMAP: Cancela la petición anterior si llega una nueva
      switchMap(response => {
        // Obtenemos los primeros N pokemon de la lista
        const pokemonToFetch = response.results.slice(0, names.length);
        // Creamos un array de observables
        const requests = pokemonToFetch.map(pokemon => 
          this.http.get<PokemonDetail>(pokemon.url).pipe(
            map(p => ({
              id: p.id,
              name: p.name,
              height: p.height,
              weight: p.weight,
              sprites: p.sprites,
              types: p.types
            }))
          )
        );
        // Usamos forkJoin para esperar todas las peticiones
        return this.forkJoinRequests(requests);
      })
    );
  }

  // Ejemplo con MERGEMAP: Ejecuta todas las peticiones en paralelo sin cancelar
  getPokemonDetailsWithMergeMap(names: string[]): Observable<PokemonDetail> {
    // Creamos un observable que emite cada nombre
    const names$ = new Observable<string>(observer => {
      names.forEach(name => observer.next(name));
      observer.complete();
    });

    return names$.pipe(
      // MERGEMAP: Ejecuta todas las peticiones en paralelo, no cancela anteriores
      mergeMap(name => 
        this.http.get<PokemonDetail>(`${this.baseUrl}/pokemon/${name}`).pipe(
          map(pokemon => ({
            id: pokemon.id,
            name: pokemon.name,
            height: pokemon.height,
            weight: pokemon.weight,
            sprites: pokemon.sprites,
            types: pokemon.types
          }))
        )
      )
    );
  }

  // Helper para extraer ID de la URL
  private extractIdFromUrl(url: string): number {
    const matches = url.match(/\/(\d+)\/$/);
    return matches ? parseInt(matches[1], 10) : 0;
  }

  // Helper para forkJoin (simulado)
  private forkJoinRequests(requests: Observable<PokemonDetail>[]): Observable<PokemonDetail[]> {
    return new Observable(observer => {
      const results: PokemonDetail[] = [];
      let completed = 0;

      requests.forEach((request, index) => {
        request.subscribe({
          next: (data) => {
            results[index] = data;
            completed++;
            if (completed === requests.length) {
              observer.next(results);
              observer.complete();
            }
          },
          error: (err) => observer.error(err)
        });
      });
    });
  }
}

