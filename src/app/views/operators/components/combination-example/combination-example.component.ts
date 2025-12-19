import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService, PokemonDetail } from '../../services/pokemon.service';
import { combineLatest, forkJoin, merge } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-combination-example',
  imports: [CommonModule],
  templateUrl: './combination-example.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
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

    .operator-section {
      margin-top: 20px;
      padding: 15px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 8px;
    }

    .operator-section h3 {
      margin-top: 0;
      font-size: 18px;
    }

    .pokemon-comparison {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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
      width: 120px;
      height: 120px;
      object-fit: contain;
    }

    .pokemon-card h4 {
      margin: 10px 0;
      text-transform: capitalize;
    }

    .stats-comparison {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 15px;
    }

    .stat-card {
      background: rgba(255, 255, 255, 0.2);
      padding: 10px;
      border-radius: 6px;
      text-align: center;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      margin: 5px 0;
    }

    .stat-label {
      font-size: 12px;
      opacity: 0.8;
    }

    button {
      width: 100%;
      padding: 12px;
      background: white;
      color: #fa709a;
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
  `]
})
export class CombinationExampleComponent implements OnInit {
  // COMBINELATEST: Emite cuando cualquiera de los observables emite
  combineLatestData: { pokemon1: PokemonDetail | null, pokemon2: PokemonDetail | null } = {
    pokemon1: null,
    pokemon2: null
  };

  // FORKJOIN: Espera a que todos los observables completen
  forkJoinData: PokemonDetail[] = [];

  // MERGE: Combina múltiples observables en uno solo
  mergeData: PokemonDetail[] = [];

  loading = {
    combineLatest: false,
    forkJoin: false,
    merge: false
  };

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadCombineLatest();
    this.loadForkJoin();
    this.loadMerge();
  }

  // COMBINELATEST: Útil cuando necesitas combinar valores que cambian con el tiempo
  loadCombineLatest(): void {
    this.loading.combineLatest = true;
    
    const pokemon1$ = this.pokemonService.getPokemonDetailsByName('pikachu');
    const pokemon2$ = this.pokemonService.getPokemonDetailsByName('charizard');

    combineLatest([pokemon1$, pokemon2$]).pipe(
      map(([p1, p2]) => ({ pokemon1: p1, pokemon2: p2 }))
    ).subscribe({
      next: (data) => {
        this.combineLatestData = data;
        this.loading.combineLatest = false;
      },
      error: (err) => {
        console.error(err);
        this.loading.combineLatest = false;
      }
    });
  }

  // FORKJOIN: Espera a que todas las peticiones completen antes de emitir
  loadForkJoin(): void {
    this.loading.forkJoin = true;

    const requests = [
      this.pokemonService.getPokemonDetailsByName('bulbasaur'),
      this.pokemonService.getPokemonDetailsByName('charmander'),
      this.pokemonService.getPokemonDetailsByName('squirtle')
    ];

    forkJoin(requests).subscribe({
      next: (pokemon) => {
        this.forkJoinData = pokemon;
        this.loading.forkJoin = false;
      },
      error: (err) => {
        console.error(err);
        this.loading.forkJoin = false;
      }
    });
  }

  // MERGE: Combina múltiples observables, emite valores conforme llegan
  loadMerge(): void {
    this.loading.merge = true;
    this.mergeData = [];

    const pokemon1$ = this.pokemonService.getPokemonDetailsByName('mewtwo');
    const pokemon2$ = this.pokemonService.getPokemonDetailsByName('mew');
    const pokemon3$ = this.pokemonService.getPokemonDetailsByName('ditto');

    merge(pokemon1$, pokemon2$, pokemon3$).subscribe({
      next: (pokemon) => {
        this.mergeData.push(pokemon);
      },
      complete: () => {
        this.loading.merge = false;
      },
      error: (err) => {
        console.error(err);
        this.loading.merge = false;
      }
    });
  }
}

