import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { RouterState } from '../../../../core/router/router-state';

@Component({
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterModule],
  selector: 'app-top-menu',
  styleUrl: './top-menu.scss',
  templateUrl: './top-menu.html',
})
export class TopMenu implements OnInit, OnDestroy {

  appLogo = 'assets/image.png'
  rotaAtual: string = ''
  inscricaoRota!: Subscription

  private routerService = inject(RouterState)

  ngOnInit(): void {
    this.inscricaoRota = this.routerService.rotaAtual$.subscribe(url => {
      this.rotaAtual = url
    })
  }

  ngOnDestroy(): void {
    this.inscricaoRota.unsubscribe()
  }

  estaNaRotaRegister(): boolean {
    return this.rotaAtual === '/register'
  }

  estaNaRotaLogin(): boolean {
    return this.rotaAtual === '/login'
  }
}
