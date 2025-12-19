import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PokemonService, PokemonDetail } from '../../services/pokemon.service';
import { debounceTime, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-switchmap-example',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './switchmap-example.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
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

    input {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      box-sizing: border-box;
      margin-top: 10px;
      background: rgba(255, 255, 255, 0.95);
      color: #333;
    }

    input:focus {
      outline: none;
      background: white;
    }

    .pokemon-detail {
      margin-top: 20px;
      padding: 20px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
    }

    .pokemon-image {
      text-align: center;
      margin: 15px 0;
    }

    .pokemon-image img {
      width: 150px;
      height: 150px;
      object-fit: contain;
    }

    .pokemon-stats {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-top: 15px;
    }

    .stat-item {
      background: rgba(255, 255, 255, 0.2);
      padding: 10px;
      border-radius: 6px;
      text-align: center;
    }

    .stat-label {
      font-size: 12px;
      opacity: 0.8;
      margin-bottom: 5px;
    }

    .stat-value {
      font-size: 18px;
      font-weight: 700;
    }

    .types {
      display: flex;
      gap: 8px;
      justify-content: center;
      margin-top: 10px;
      flex-wrap: wrap;
    }

    .type-badge {
      padding: 4px 12px;
      background: rgba(255, 255, 255, 0.3);
      border-radius: 12px;
      font-size: 12px;
      text-transform: capitalize;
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

    .error {
      color: #ff6b6b;
      padding: 10px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      margin-top: 10px;
    }
  `]
})
export class SwitchmapExampleComponent {
  searchControl = new FormControl('');
  pokemon: PokemonDetail | null = null;
  loading = false;
  error: string | null = null;
  requestCount = 0;

  constructor(private pokemonService: PokemonService) {
    // SWITCHMAP: Cancela la petición anterior cuando el usuario escribe algo nuevo
    this.searchControl.valueChanges.pipe(
      debounceTime(500), // Espera 500ms después de que el usuario deje de escribir
      distinctUntilChanged(), // Solo emite si el valor cambió
      switchMap(name => {
        if (!name || name.trim() === '') {
          this.pokemon = null;
          return of(null);
        }
        this.loading = true;
        this.error = null;
        this.requestCount++;
        return this.pokemonService.getPokemonDetailsByName(name.toLowerCase()).pipe(
          catchError(err => {
            this.error = 'Pokemon no encontrado';
            this.loading = false;
            return of(null);
          })
        );
      })
    ).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      }
    });
  }
}

