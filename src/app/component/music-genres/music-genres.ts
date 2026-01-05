import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface dataMusicGenres {
  image: string;
}

@Component({
  selector: 'app-music-genres',
  imports: [CommonModule],
  templateUrl: './music-genres.html',
  styleUrl: './music-genres.css',
})
export class MusicGenres {
  dataMusicGenres: dataMusicGenres [] = [
    {image:'music-genres1.png'},
    {image:'music-genres2.png'},
    {image:'music-genres3.png'},
    {image:'music-genres4.png'},

  ]
}
