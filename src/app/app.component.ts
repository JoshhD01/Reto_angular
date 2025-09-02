import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button1Component } from './Components/button1/button1.component';
import { Button2Component } from './Components/button2/button2.component';
import { Button3Component } from './Components/button3/button3.component';
import { ChangeColorComponent } from './Components/change-color/change-color.component';
import { ContainerComponent } from './Components/container/container.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Button1Component, Button2Component, Button3Component, ChangeColorComponent, ContainerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Reto_angular';
}
