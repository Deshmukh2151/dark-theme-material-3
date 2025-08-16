import { Component, Renderer2 } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  isDarkTheme = false;
  constructor(private renderer: Renderer2) {}
  toggleTheme(): void {
    this.isDarkTheme = !this.isDarkTheme;
    const themeClass = this.isDarkTheme ? 'dark-theme' : '';
    this.renderer.setAttribute(document.body, 'class', themeClass);
  }
}
