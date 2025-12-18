import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataTopAlbum {
  image: string;
  music: string;
  name: string;
}
@Component({
  selector: 'app-topalbums',
  imports: [CommonModule],
  templateUrl: './topalbums.html',
  styleUrl: './topalbums.css',
})
export class Topalbums {
  dataTopAlbum: dataTopAlbum[] = [
    {image: 'topalb1.png', music: 'Adele 21', name:'Adele' },
    {image: 'topalb2.png', music: 'Scorpion', name:'Drake' },
    {image: 'topalb3.png', music: 'Harry"s House', name:'Harry Styles' },
    {image: 'topalb4.png', music: 'Born To Die', name:'Lana Del Ray' },
    {image: 'topalb5.png', music: 'Beauty Behind the...', name:'The Weekend' }
  ]
}
