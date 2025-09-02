import { Component } from '@angular/core';

@Component({
  selector: 'app-button2',
  standalone: true,
  imports: [],
  templateUrl: './button2.component.html',
  styleUrl: './button2.component.scss'
})
export class Button2Component {   
  VerifyExistenceHolaUsuario() {
    let cDiv = document.getElementById('container-div');

    if (!cDiv) {
      alert('No se encontró el div container-div');
      return;
    }

    else {
      const h1HelloWorld = document.createElement('h1');
      h1HelloWorld.id = 'h1-hola-usuario';
      h1HelloWorld.innerText = 'Hola usuario';
      cDiv.appendChild(h1HelloWorld);
      alert('Hola usuario agregado al container-div');
    }
  }

}
