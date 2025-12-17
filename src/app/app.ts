import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidenav } from "./sidenav/sidenav";
import { Main } from "./main/main";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidenav, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project-music');

  imageUrl = '/public/favicon.icon';
}
