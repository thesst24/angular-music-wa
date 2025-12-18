import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DataMusicvideo {
  image: string;
  music: string;
  name: string;
  view: string
}

@Component({
  selector: 'app-musicvideo',
  imports: [CommonModule],
  templateUrl: './musicvideo.html',
  styleUrl: './musicvideo.css',
})
export class Musicvideo {
    dataMusic: DataMusicvideo[] = [
      {image: 'musicvdo1.png', music: 'Gossip', name:'Maneskin' ,view: '3M' },
      {image: 'musicvdo2.png', music: 'Shap Of You', name:'Ed Sheeran' ,view: '5M' },
      {image: 'musicvdo3.png', music: 'Someone Like You', name:'Adele', view: '3M' }
    ]
}
