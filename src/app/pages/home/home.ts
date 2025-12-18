import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Header } from "../../home/header/header";
import { Weektopsong } from "../../home/weektopsong/weektopsong";
import { Newsongs } from "../../home/newsongs/newsongs";
import { Trendingsongs } from "../../home/trendingsongs/trendingsongs";
import { Popularartists } from "../../home/popularartists/popularartists";
import { Musicvideo } from "../../home/musicvideo/musicvideo";
import { Albums } from "../albums/albums";
import { Topalbums } from "../../home/topalbums/topalbums";
import { Moodplaylist } from "../../home/moodplaylist/moodplaylist";

@Component({
  selector: 'app-home',
  imports: [ButtonModule, Header, Weektopsong, Newsongs, Trendingsongs, Popularartists, Musicvideo, Albums, Topalbums, Moodplaylist],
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
