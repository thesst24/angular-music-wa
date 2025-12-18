import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DataPopularArtists {
  img: string;
  name: string;
}

@Component({
  selector: 'app-popularartists',
  imports: [CommonModule],
  templateUrl: './popularartists.html',
  styleUrl: './popularartists.css',
})
export class Popularartists {
  dataPopularArt: DataPopularArtists[] = [
    {img: 'popular1.png',
      name: 'Eminiem'
    },
    {img: 'popular2.png',
      name: 'The Weekend'
    },
    {img: 'popular3.png',
      name: 'Adele'
    },
    {img: 'popular4.png',
      name: 'Lana Del Ray'
    },
    {img: 'popular5.png',
      name: 'Harry Styles'
    },
    {img: 'popular7.png',
      name: 'Billie Eilish'
    },
  ]
}
