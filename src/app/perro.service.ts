import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PerroService {
  private apiUrl = 'http://192.168.1.129:8080/perros';

  constructor(private http: HttpClient) { }

  getPerros(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  savePerro(perro: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, perro);
  }

  updatePerro(id: number, perro: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, perro);
  }

  deletePerro(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
