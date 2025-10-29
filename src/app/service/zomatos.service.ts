import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Zomato } from '../models/zomato';

@Injectable({
  providedIn: 'root'
})
export class ZomatosService {

  private url="http://localhost:8089/api/v1/getall"

  constructor(private http:HttpClient) { }
  getall():Observable<Zomato[]>{
    return this.http.get<Zomato[]>(`${this.url}`)
  }



getsingleproduct(name: string): Observable<Zomato> {
  return this.http.get<Zomato>("http://localhost:8089/api/v1/getsingle/" + name);
}

}
