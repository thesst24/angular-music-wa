import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkActive, ButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
