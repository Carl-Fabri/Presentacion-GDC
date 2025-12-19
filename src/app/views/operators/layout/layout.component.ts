import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapExampleComponent } from '../components/map-example/map-example.component';
import { SwitchmapExampleComponent } from '../components/switchmap-example/switchmap-example.component';
import { MergemapExampleComponent } from '../components/mergemap-example/mergemap-example.component';
import { CombinationExampleComponent } from '../components/combination-example/combination-example.component';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    MapExampleComponent,
    SwitchmapExampleComponent,
    MergemapExampleComponent,
    CombinationExampleComponent
  ],
  templateUrl: './layout.component.html',
  styles: [`
    .layout-container {
      padding: 30px;
      max-width: 1600px;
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

    .operators-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
      gap: 30px;
      margin-bottom: 30px;
    }

    .operator-wrapper {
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

    .full-width {
      grid-column: 1 / -1;
    }

    @media (max-width: 768px) {
      .operators-grid {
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

}
