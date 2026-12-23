import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  imgHero = "assets/imagem-hero.svg"

  private auth = inject(Auth)
  private router = inject(Router)

  //Ou
  // constructor(
  //   private router: Router,
  //   private auth: Auth,
  // ) { }

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/tasks'])
    }
  }
}
