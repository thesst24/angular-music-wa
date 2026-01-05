import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataMoodPlaylist {
  image: string;
  music: string;
}

@Component({
  selector: 'app-mood-playlist',
  imports: [CommonModule],
  templateUrl: './mood-playlist.html',
  styleUrl: './mood-playlist.css',
})
export class MoodPlaylist {
dataMoodplaylist: dataMoodPlaylist[] = [
    {image: 'mood1.png', music: 'Time' },
    {image: 'mood2.png', music: '112' },
    {image: 'mood3.png', music: 'We Don"t Care'},
    {image: 'mood4.png', music: 'Who I Am' },
    {image: 'mood5.png', music: 'Baixo' }
  ]
}
