import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { WeeklyTopSongs } from "../../component/weekly-top-songs/weekly-top-songs";
import { NewReleaseSongs } from "../../component/new-release-songs/new-release-songs";
import { TrendingSongs } from "../../component/trending-songs/trending-songs";
import { PopularArtists } from "../../component/popular-artists/popular-artists";
import { MusicVideo } from "../../component/music-video/music-video";
import { MoodPlaylist } from "../../component/mood-playlist/mood-playlist";
import { Header1 } from "../../component/header1/header1";
import { TopAlbums } from "../../component/top-albums/top-albums";


@Component({
  selector: 'app-home',
  imports: [ButtonModule, WeeklyTopSongs, NewReleaseSongs, TrendingSongs, PopularArtists, MusicVideo, TopAlbums, MoodPlaylist, Header1],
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

  constructor(private auth: Auth, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
