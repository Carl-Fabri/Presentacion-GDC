import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-right-element',
  imports: [CommonModule],
  templateUrl: './right-element.component.html',
  styles: [`
    .container {
      padding: 20px;
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      border-radius: 12px;
      color: white;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      min-height: 200px;
    }

    h2 {
      margin-top: 0;
      font-size: 24px;
      font-weight: 600;
    }

    .value-display {
      background: rgba(255, 255, 255, 0.2);
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
      min-height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: 500;
      word-break: break-word;
      transition: all 0.3s ease;
    }

    .value-display.updated {
      animation: pulse 0.5s ease;
      background: rgba(255, 255, 255, 0.3);
    }

    @keyframes pulse {
      0% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.02);
      }
      100% {
        transform: scale(1);
      }
    }

    .stats {
      display: flex;
      gap: 15px;
      margin-top: 20px;
    }

    .stat-item {
      flex: 1;
      background: rgba(255, 255, 255, 0.2);
      padding: 12px;
      border-radius: 8px;
      text-align: center;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      display: block;
    }

    .stat-label {
      font-size: 12px;
      opacity: 0.9;
      margin-top: 4px;
    }

    .info {
      margin-top: 20px;
      padding: 12px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.6;
    }

    .history {
      margin-top: 15px;
      max-height: 150px;
      overflow-y: auto;
    }

    .history-item {
      padding: 8px;
      margin: 4px 0;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 6px;
      font-size: 13px;
    }

    code {
      background: rgba(0, 0, 0, 0.2);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: 'Courier New', monospace;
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
  `]
})
export class RightElementComponent implements OnChanges {
  // @Input() permite recibir datos del componente padre
  @Input() sharedData: string = 'Ningún valor compartido aún';
  
  receivedValue: string = 'Ningún valor compartido aún';
  updateCount: number = 0;
  isUpdated: boolean = false;
  valueHistory: string[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    // Se ejecuta cada vez que cambia el valor de @Input()
    if (changes['sharedData'] && !changes['sharedData'].firstChange) {
      this.receivedValue = this.sharedData;
      this.updateCount++;
      this.isUpdated = true;
      
      // Agregamos al historial (máximo 10 valores)
      if (this.sharedData && this.sharedData !== 'Ningún valor compartido aún') {
        this.valueHistory.unshift(this.sharedData);
        if (this.valueHistory.length > 10) {
          this.valueHistory.pop();
        }
      }

      // Removemos la clase de animación después de un tiempo
      setTimeout(() => {
        this.isUpdated = false;
      }, 500);
    } else if (changes['sharedData']?.firstChange) {
      // Primera carga
      this.receivedValue = this.sharedData;
    }
  }
}
