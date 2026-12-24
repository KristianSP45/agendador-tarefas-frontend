import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, Service, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { jwtDecode, JwtPayload } from "jwt-decode";
import { Auth } from './auth';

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

export interface UserRegisterResponse {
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

@Injectable({
    providedIn: 'root'
})
export class User {
    private apiUrl = 'http://localhost:8083'

    constructor(private http: HttpClient, private auth: Auth){
        const usuarioSalvo = this.auth.getUser()
        if (usuarioSalvo) {
            this.user.set(usuarioSalvo)
        }
    }

    user = signal<UserRegisterResponse | null>(null)

    register(body: UserRegisterPayload): Observable<UserRegisterResponse> {
        return this.http.post<UserRegisterResponse>(`${this.apiUrl}/usuario`, body)
    }

    login(body: UserLoginPayload): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/usuario/login`, body, { responseType: 'text' as 'json' })
    }

    getUserByEmail(token: string): Observable<UserRegisterResponse> {
        const email = this.getEmailFromToken(token)
        if (!email) throw new Error('Token Inválido')
        const headers = new HttpHeaders({ Authorization: `${token}` })
        return this.http.get<UserRegisterResponse>(`${this.apiUrl}/usuario?email=${email}`, { headers })
    }

    getEmailFromToken(token: string): string | null {
        try {
            const decoded = jwtDecode<JwtPayload>(token)
            return decoded?.sub || null
        } catch (error) {
            return null
        }
    }

    getUser(): UserRegisterResponse | null {
        return this.user()
    }
}
