import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { RightElementReactiveComponent } from './views/observables/right-element-reactive/right-element-reactive.component';
//import { LeftElementReactiveComponent } from './views/observables/left-element-reactive/left-element-reactive.component';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet, LeftElementReactiveComponent, RightElementReactiveComponent],
  imports: [RouterOutlet],

  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'test-rxjs';
}
