import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService, PokemonDetail } from '../../services/pokemon.service';
import { mergeMap, map, toArray } from 'rxjs/operators';
import { from } from 'rxjs';

@Component({
  selector: 'app-mergemap-example',
  imports: [CommonModule],
  templateUrl: './mergemap-example.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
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

    .pokemon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 15px;
      margin-top: 15px;
    }

    .pokemon-card {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      padding: 15px;
      text-align: center;
    }

    .pokemon-card img {
      width: 100px;
      height: 100px;
      object-fit: contain;
    }

    .pokemon-card h4 {
      margin: 10px 0 5px 0;
      text-transform: capitalize;
      font-size: 16px;
    }

    .pokemon-card .types {
      display: flex;
      gap: 5px;
      justify-content: center;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .type-badge {
      padding: 2px 8px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 10px;
      font-size: 11px;
      text-transform: capitalize;
    }

    button {
      width: 100%;
      padding: 12px;
      background: white;
      color: #4facfe;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 10px;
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

    .progress {
      margin-top: 10px;
      padding: 10px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      font-size: 14px;
    }
  `]
})
export class MergemapExampleComponent implements OnInit {
  pokemonList: PokemonDetail[] = [];
  loading = false;
  completedRequests = 0;
  totalRequests = 5;

  private pokemonNames = ['pikachu', 'charizard', 'blastoise', 'venusaur', 'mewtwo'];

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemon();
  }

  loadPokemon(): void {
    this.loading = true;
    this.completedRequests = 0;
    this.pokemonList = [];

    // MERGEMAP: Ejecuta todas las peticiones en paralelo sin cancelar ninguna
    from(this.pokemonNames).pipe(
      mergeMap(name => 
        this.pokemonService.getPokemonDetailsByName(name).pipe(
          map(pokemon => {
            this.completedRequests++;
            return pokemon;
          })
        )
      ),
      toArray() // Recolecta todos los resultados en un array
    ).subscribe({
      next: (pokemon) => {
        this.pokemonList = pokemon;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}

