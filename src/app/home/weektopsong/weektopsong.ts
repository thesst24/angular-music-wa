import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

export interface dataWeekTop {
  image: string;
  music: string;
  name: string;
}

@Component({
  selector: 'app-weektopsong',
  imports: [CommonModule],
  templateUrl: './weektopsong.html',
  styleUrl: './weektopsong.css',
})
export class Weektopsong {

  dataCard: dataWeekTop[] = [
    {image: 'topsong.png', music: 'Whatever It Takes', name:'Imagene Dragons' },
    {image: 'topsong1.png', music: 'Skayfall', name:'Adele' },
    {image: 'topsong2.png', music: 'Superman', name:'Eminiem' },
    {image: 'topsong3.png', music: 'Softcore', name:'The Neighberhood' },
    {image: 'topsong4.png', music: 'The Lonliest', name:'Maneskin' }
  ]
}
