import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ServidorGraphqlService {

  private url = 'http://localhost:8080/graphql';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.post<any>(this.url, {
      query: `
        query {
          servidores {
            id
            nome
            cargo
          }
        }
      `
    }).pipe(
      map(res => res.data.servidores)
    );
  }

  cadastrar(input: any) {
    return this.http.post(this.url, {
      query: `
        mutation ($input: ServidorInput) {
          cadastrarServidor(input: $input) {
            id
          }
        }
      `,
      variables: { input }
    });
  }

  remover(id: number) {
    return this.http.post(this.url, {
      query: `
        mutation ($id: ID!) {
          removerServidor(id: $id)
        }
      `,
      variables: { id }
    });
  }

  atualizar(id: number, input: any) {
    return this.http.post(this.url, {
      query: `
        mutation ($id: ID!, $input: ServidorInput) {
          atualizarServidor(id: $id, input: $input) {
            id
          }
        }
      `,
      variables: { id, input }
    });
  }
}
