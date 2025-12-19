import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService, PokemonListResponse, PokemonListItem } from '../../services/pokemon.service';
import { map } from 'rxjs/operators';

interface PokemonWithCombinedName {
  name: string;
  id: number;
  combinedName: string; // Nombre combinado con ID usando map
}

@Component({
  selector: 'app-map-example',
  imports: [CommonModule],
  templateUrl: './map-example.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      color: white;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.3);
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 10px;
    }

    h2 {
      margin-top: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .info {
      margin: 15px 0;
      padding: 12px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.6;
    }

    .pokemon-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
      margin-top: 15px;
    }

    .pokemon-item {
      background: rgba(255, 255, 255, 0.2);
      padding: 10px;
      border-radius: 8px;
      text-align: center;
      font-size: 14px;
    }

    .pokemon-item strong {
      display: block;
      margin-bottom: 5px;
      text-transform: capitalize;
    }

    .combined-name {
      font-size: 13px;
      font-weight: 600;
      color: #ffd700;
      margin-top: 5px;
    }

    code {
      background: rgba(0, 0, 0, 0.2);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
    }

    .loading {
      text-align: center;
      padding: 20px;
    }
  `]
})
export class MapExampleComponent implements OnInit {
  pokemonList: PokemonWithCombinedName[] = [];
  loading = false;
  error: string | null = null;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemon();
  }

  loadPokemon(): void {
    this.loading = true;
    this.error = null;

    // Usamos MAP para transformar cada Pokemon y combinar nombre con ID
    this.pokemonService.getPokemonList(10, 0).pipe(
      // MAP: Transformamos el array de resultados para combinar nombre e ID
      map((response: PokemonListResponse) => 
        response.results.map((pokemon: PokemonListItem) => ({
          name: pokemon.name,
          id: pokemon.id || 0,
          // MAP dentro de MAP: Combinamos nombre e ID en una sola cadena
          combinedName: `${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} #${pokemon.id || 'N/A'}`
        }))
      )
    ).subscribe({
      next: (transformedPokemon) => {
        this.pokemonList = transformedPokemon;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los pokemon';
        this.loading = false;
        console.error(err);
      }
    });
  }
}

