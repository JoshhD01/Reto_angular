import { Component } from '@angular/core';

@Component({
  selector: 'app-button3',
  standalone: true,
  imports: [],
  templateUrl: './button3.component.html',
  styleUrl: './button3.component.scss'
})
export class Button3Component {
    VerifyExistenceHolaATodos() {
    let cDiv = document.getElementById('container-div');

    if (!cDiv) {
      alert('No se encontró el div container-div');
      return;
    }

    else {
      const h1HelloWorld = document.createElement('h1');
      h1HelloWorld.id = 'h1-hola-a-todos';
      h1HelloWorld.innerText = 'Hola a todos';
      cDiv.appendChild(h1HelloWorld);
      alert('Hola a todos agregado al container-div');
    }
  }

}
