import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataPopularArtists {
  img: string;
  name: string;
}

@Component({
  selector: 'app-popular-artists',
  imports: [CommonModule],
  templateUrl: './popular-artists.html',
  styleUrl: './popular-artists.css',
})
export class PopularArtists {

  dataPopularArt: dataPopularArtists[] = [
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
