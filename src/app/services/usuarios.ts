import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {

  api = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<any[]>(this.api);
  }

  adicionar(usuario: any) {
    return this.http.post(this.api, usuario);
  }

  atualizar(usuario: any) {
    return this.http.put(`${this.api}/${usuario.id}`, usuario);
  }

  excluir(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
