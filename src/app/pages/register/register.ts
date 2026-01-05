import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FormsModule } from '@angular/forms'
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
form = { username: '', email: '', password: '' };
constructor(private auth: Auth) {}

register() {
  this.auth.register(this.form).subscribe({
    next: () => alert('Register success'),
    error: err => alert(err.error.message)
  });
}
}
