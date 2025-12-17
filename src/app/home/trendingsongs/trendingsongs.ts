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
    {rank: '#1', img: 'trendingsong1.png',music: 'Sorfcore',
      name: 'The neighberhood', date: 'Nov 4, 2023', album:'Hard to Imagine the Neighbourhood Ever Changing',
      time: '3:26'
    },
    {rank: '#2', img: 'trendingsong1.png',music: 'Sorfcore',
      name: 'The neighberhood', date: 'Nov 4, 2023', album:'Hard to Imagine the Neighbourhood Ever Changing',
      time: '3:26'
    },
    {rank: '#3', img: 'trendingsong1.png',music: 'Sorfcore',
      name: 'The neighberhood', date: 'Nov 4, 2023', album:'Hard to Imagine the Neighbourhood Ever Changing',
      time: '3:26'
    }
  ]

headerListSong = [
  { label: "", key: "num" },
  { label: "", key: "img" },
  { label: "", key: "music" },
  { label: "", key: "name" },
  { label: "Relase Date", key: "date" },
  { label: "album", key: "album" },
  { label: "Time", key: "time" },
] as const;

}
