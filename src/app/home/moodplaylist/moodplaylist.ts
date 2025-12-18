import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataMoodplaylist {
  image: string;
  music: string;
}
@Component({
  selector: 'app-moodplaylist',
  imports: [CommonModule],
  templateUrl: './moodplaylist.html',
  styleUrl: './moodplaylist.css',
})
export class Moodplaylist {
  dataMoodplaylist: dataMoodplaylist[] = [
    {image: 'mood1.png', music: 'Time' },
    {image: 'mood2.png', music: '112' },
    {image: 'mood3.png', music: 'We Don"t Care'},
    {image: 'mood4.png', music: 'Who I Am' },
    {image: 'mood5.png', music: 'Baixo' }
  ]
}
