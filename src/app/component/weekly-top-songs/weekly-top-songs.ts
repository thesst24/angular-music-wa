import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

export interface dataWeekTop {
  image: string;
  music: string;
  name: string;
}

@Component({
  selector: 'app-weekly-top-songs',
  imports: [CommonModule],
  templateUrl: './weekly-top-songs.html',
  styleUrl: './weekly-top-songs.css',
})
export class WeeklyTopSongs {
  
 dataCard: dataWeekTop[] = [
    {image: 'topsong.png', music: 'Whatever It Takes', name:'Imagene Dragons' },
    {image: 'topsong1.png', music: 'Skayfall', name:'Adele' },
    {image: 'topsong2.png', music: 'Superman', name:'Eminiem' },
    {image: 'topsong3.png', music: 'Softcore', name:'The Neighberhood' },
    {image: 'topsong4.png', music: 'The Lonliest', name:'Maneskin' }
  ]
}
