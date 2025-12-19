import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-left-element',
  imports: [CommonModule, FormsModule],
  templateUrl: './left-element.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 12px;
      color: white;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    h2 {
      margin-top: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .input-group {
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-weight: 500;
      font-size: 14px;
    }

    input {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      box-sizing: border-box;
      background: rgba(255, 255, 255, 0.95);
      transition: background 0.3s ease;
    }

    input:focus {
      outline: none;
      background: white;
    }

    button {
      width: 100%;
      padding: 14px;
      background: white;
      color: #667eea;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    button:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }

    button:active {
      transform: translateY(0);
    }

    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .info {
      margin-top: 20px;
      padding: 12px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.6;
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

    code {
      background: rgba(0, 0, 0, 0.2);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
    }
  `]
})
export class LeftElementComponent {
  inputValue: string = '';

  // @Output() permite emitir eventos al componente padre
  @Output() dataShared = new EventEmitter<string>();

  shareData(): void {
    if (this.inputValue.trim()) {
      // Emitimos el valor mediante EventEmitter (comunicación imperativa)
      this.dataShared.emit(this.inputValue.trim());
      this.inputValue = ''; // Limpiamos el input después de compartir
    }
  }

  shareRandomValue(): void {
    const randomValues = [
      '¡Hola desde el componente izquierdo!',
      'Comunicación con @Input() y @Output()',
      'Angular permite comunicación imperativa',
      'Este es un valor aleatorio',
      'Comunicación padre-hijo',
      'Angular + @Input/@Output = 💪'
    ];
    const randomValue = randomValues[Math.floor(Math.random() * randomValues.length)];
    this.dataShared.emit(randomValue);
  }
}
