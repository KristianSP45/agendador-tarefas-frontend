import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';

interface UserRegisterPayload {
    nome: string,
    email: string,
    senha: string,
    enderecos?: [
        {
            rua: string,
            numero: number,
            complemento: string,
            cidade: string,
            estado: string,
            cep: string
        }
    ],
    telefones?: [
        {
            numero: string,
            ddd: string
        }
    ]
}

interface UserRegisterResponde {
    nome: string,
    email: string,
    senha: string,
    enderecos: [
        {
            rua: string,
            numero: number,
            complemento: string,
            cidade: string,
            estado: string,
            cep: string
        }
    ] | null,
    telefones: [
        {
            numero: string,
            ddd: string
        }
    ] | null
}

export interface UserLoginPayload {
    email: string,
    senha: string
}

@Service()
export class User {
    private apiUrl = 'http://localhost:8083'

    private http = inject(HttpClient);

    register(body: UserRegisterPayload): Observable<UserRegisterResponde> {
        return this.http.post<UserRegisterResponde>(`${this.apiUrl}/usuario`, body)
    }

    login(body: UserLoginPayload): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/usuario/login`, body, { responseType: 'text' as 'json' })
    }
}
