import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataWeekTop {
  image: string;
  music: string;
  name: string;
}

@Component({
  selector: 'app-newsongs',
  imports: [CommonModule],
  templateUrl: './newsongs.html',
  styleUrl: './newsongs.css',
})
export class Newsongs {

  dataCard: dataWeekTop[] = [
    {image: 'newsong1.png', music: 'Time', name:'Luciano' },
    {image: 'newsong2.png', music: '112', name:'jazzek' },
    {image: 'newsong3.png', music: 'We Don"t Care', name:'Kyanu & Dj Gullum' },
    {image: 'newsong4.png', music: 'Who I Am', name:'Alan Walker & Eilas' },
    {image: 'newsong5.png', music: 'Baixo', name:'XXAnteria' }
  ]
}
