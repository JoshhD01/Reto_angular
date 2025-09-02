import { Component } from '@angular/core';


@Component({
  selector: 'app-container',
  standalone: true,
  imports: [],
  templateUrl: './container.component.html',
  styleUrl: './container.component.scss'
})


export class ContainerComponent {
  
  VerifyExistenceContainer() {
    let mainDiv = document.getElementById('main-div');
    
    if (!mainDiv) {
      alert('No se encontró el div main-div');
      return;
    }
    
    let containerDiv = document.getElementById('container-div');
    
    if (containerDiv) {
      alert('El div container ya existe dentro de main-div');
    } else {
      const newDiv = document.createElement('div');
      newDiv.id = 'container-div';
      
      mainDiv.appendChild(newDiv);
      alert('Nuevo div agregado al main-div');
      console.log('Div creado y agregado exitosamente al main-div');
    }
  }
}
