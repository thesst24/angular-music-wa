import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface dataMusicGenres {
  imgUrl: string;
}

@Component({
  selector: 'app-musicmood',
  imports: [],
  templateUrl: './musicmood.html',
  styleUrl: './musicmood.css',
})
export class Musicmood {
  dataMusicGenres: dataMusicGenres[] = [
    {imgUrl: 'music-genres1'},
    {imgUrl: 'music-genres2'},
    {imgUrl: 'music-genres3'}
  ]
}
