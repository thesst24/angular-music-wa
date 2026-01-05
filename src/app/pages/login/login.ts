import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../services/auth';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [RouterLink, RouterLinkActive,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

form = { email: '', password: '' };

constructor(private auth: Auth, private router: Router){}

login() {
  this.auth.login(this.form).subscribe({
    next: (res: any) => {
      this.auth.saveToken(res.token);

      this.router.navigate(['/app'])
      alert('Login success');
    },
    error: err => alert(err.error.message)
  });
}


}
