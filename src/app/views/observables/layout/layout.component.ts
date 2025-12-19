import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeftElementComponent } from '../left-element/left-element.component';
import { RightElementComponent } from '../right-element/right-element.component';
import { LeftElementReactiveComponent } from '../left-element-reactive/left-element-reactive.component';
import { RightElementReactiveComponent } from '../right-element-reactive/right-element-reactive.component';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule, 
    LeftElementComponent, 
    RightElementComponent,
    LeftElementReactiveComponent,
    RightElementReactiveComponent
  ],
  templateUrl: './layout.component.html',
  styles: [`
    .layout-container {
      padding: 30px;
      max-width: 1400px;
      margin: 0 auto;
      min-height: 100vh;
      background: linear-gradient(to bottom, #f5f7fa 0%, #c3cfe2 100%);
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
      color: #2d3748;
    }

    .header h1 {
      font-size: 36px;
      font-weight: 700;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      font-size: 18px;
      color: #4a5568;
      font-weight: 400;
    }

    .components-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 30px;
      align-items: start;
    }

    .component-wrapper {
      animation: fadeIn 0.5s ease-in;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .comparison-section {
      margin-top: 50px;
      padding: 30px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .comparison-title {
      font-size: 28px;
      font-weight: 700;
      color: #2d3748;
      margin-bottom: 30px;
      text-align: center;
    }

    .comparison-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 30px;
      margin-bottom: 30px;
    }

    .comparison-item {
      padding: 20px;
      border-radius: 8px;
      border: 2px solid #e2e8f0;
    }

    .comparison-item h3 {
      margin-top: 0;
      color: #2d3748;
      font-size: 20px;
    }

    .comparison-item.reactive {
      border-color: #667eea;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
    }

    .comparison-item.imperative {
      border-color: #f093fb;
      background: linear-gradient(135deg, rgba(240, 147, 251, 0.05) 0%, rgba(245, 87, 108, 0.05) 100%);
    }

    .comparison-item ul {
      margin: 10px 0;
      padding-left: 20px;
    }

    .comparison-item li {
      margin: 8px 0;
      color: #4a5568;
      line-height: 1.6;
    }

    .comparison-item li strong {
      color: #2d3748;
    }

    @media (max-width: 768px) {
      .components-grid {
        grid-template-columns: 1fr;
      }

      .comparison-grid {
        grid-template-columns: 1fr;
      }

      .layout-container {
        padding: 20px;
      }

      .header h1 {
        font-size: 28px;
      }
    }
  `]
})
export class LayoutComponent {
  // Propiedad que almacena el valor compartido entre componentes (para comunicación imperativa)
  sharedData: string = 'Ningún valor compartido aún';

  // Método que se ejecuta cuando el componente izquierdo emite un evento (comunicación imperativa)
  onDataShared(value: string): void {
    this.sharedData = value;
  }
}
