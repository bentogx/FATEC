import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-minha-conta',
  imports: [DatePipe, RouterLink],
  templateUrl: './minha-conta.html',
  styleUrl: './minha-conta.css',
})
export class MinhaConta {
  protected readonly auth = inject(AuthService);

  protected formatarCpf(cpf: string): string {
    const digitos = cpf.replace(/\D/g, '');
    return digitos.length === 11
      ? `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`
      : cpf;
  }
}
