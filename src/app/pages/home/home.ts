import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Header } from "../../home/header/header";
import { Weektopsong } from "../../home/weektopsong/weektopsong";
import { Newsongs } from "../../home/newsongs/newsongs";
import { Trendingsongs } from "../../home/trendingsongs/trendingsongs";

@Component({
  selector: 'app-home',
  imports: [ButtonModule, Header, Weektopsong, Newsongs, Trendingsongs],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

    toggleDarkMode() {
    const element = document.querySelector('html');
    if (element !== null) {
      element.classList.toggle('my-app-dark');
    }
  }
}
