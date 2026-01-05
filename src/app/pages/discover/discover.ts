import { Component } from '@angular/core';
import { MusicGenres } from "../../component/music-genres/music-genres";
import { Header1 } from "../../component/header1/header1";
import { MoodPlaylist } from "../../component/mood-playlist/mood-playlist";
import { PopularArtists } from "../../component/popular-artists/popular-artists";
import { NewReleaseSongs } from "../../component/new-release-songs/new-release-songs";
import { TopAlbums } from "../../component/top-albums/top-albums";
import { MusicVideo } from "../../component/music-video/music-video";

@Component({
  selector: 'app-discover',
  imports: [MusicGenres, Header1, MoodPlaylist, PopularArtists, NewReleaseSongs, TopAlbums, MusicVideo],
  templateUrl: './discover.html',
  styleUrl: './discover.css',
})
export class Discover {

}
