import { Component } from '@angular/core';

@Component({
  selector: 'app-change-color',
  standalone: true,
  imports: [],
  templateUrl: './change-color.component.html',
  styleUrl: './change-color.component.scss'
})
export class ChangeColorComponent {
  backgroundColors = [{ bg: 'red'}, { bg: 'green'}, { bg: 'blue'}];
  index = 0;
  ChangeColor() {
    this.index = (this.index + 1) % this.backgroundColors.length;
    const currentColor = this.backgroundColors[this.index];

    document.documentElement.style.setProperty('--background-color', currentColor.bg);
  }

}
