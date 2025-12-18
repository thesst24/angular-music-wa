import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DataTrendingSong {
    rank: string;
    img: string;
    music: string;
    name: string;
    date: string;
    album: string;
    time: string;
}
@Component({
  selector: 'app-trendingsongs',
  imports: [CommonModule],
  templateUrl: './trendingsongs.html',
  styleUrl: './trendingsongs.css',
})
export class Trendingsongs {

  dataListTrending: DataTrendingSong[] = [
    {rank: '#1', 
      img: 'trendingsong4.png',
      music: 'Sorfcore',
      name: 'The neighberhood', 
      date: 'Nov 4, 2023', 
      album:'Hard to Imagine the Neighbourhood Ever Changing',
      time: '3:26'
    },
    {rank: '#2', 
      img: 'trendingsong1.png',
      music: 'Skyfall Beats',
      name: 'nightmares', 
      date: 'Oct 26, 2023', 
      album:'nightmares',
      time: '2:45'
    },
    {rank: '#3', 
      img: 'trendingsong3.png',
      music: 'Greedy',
      name: 'tate mcrae', 
      date: 'Dec 30, 2023', 
      album:'Greedy',
      time: '2:11'
    },
    {rank: '#4', 
      img: 'trendingsong4.png',
      music: 'Lovin On me',
      name: 'jack harlow', 
      date: 'Dec 30, 2023', 
      album:'Lovin On me',
      time: '2:18'
    },
    {rank: '#5', 
      img: 'trendingsong5.png',
      music: 'pain the town red',
      name: 'Doja Cat', 
      date: 'Dec 29, 2023', 
      album:'Paint The Town Red',
      time: '3:51'
    },
    {rank: '#6', 
      img: 'trendingsong6.png',
      music: 'Dancin On Night',
      name: 'Dualipa', 
      date: 'may 27, 2023', 
      album:'Dance The Night(From Barbie Moview)',
      time: '2:56'
    },
    {rank: '#7', 
      img: 'trendingsong7.png',
      music: 'Water',
      name: 'Tyla', 
      date: 'Dec 10, 2023', 
      album:'Water',
      time: '3:20'
    }
  ]

}
