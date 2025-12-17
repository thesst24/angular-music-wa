import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { LucideAngularModule, CircleUserRound, Disc, ListMusic, List} from 'lucide-angular';

@Component({
  selector: 'app-sidenav',
  imports: [RouterLink, RouterLinkActive,LucideAngularModule],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css',
})
export class Sidenav {
  // Add Icon Lucide
  CircleUserRound = CircleUserRound;
  Disc = Disc
  ListMusic = ListMusic
}
