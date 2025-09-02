import { Component } from '@angular/core';

@Component({
  selector: 'app-button1',
  standalone: true,
  imports: [],
  templateUrl: './button1.component.html',
  styleUrl: './button1.component.scss'
})
export class Button1Component {
    VerifyExistenceHelloWorld() {
    let cDiv = document.getElementById('container-div');

    if (!cDiv) {
      alert('No se encontró el div container-div');
      return;
    }

    else {
      const h1HelloWorld = document.createElement('h1');
      h1HelloWorld.id = 'h1-hello-world';
      h1HelloWorld.innerText = 'Hola mundo';
      cDiv.appendChild(h1HelloWorld);
      alert('Hello World agregado al container-div');
    }
  }
}
