import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable , of} from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class ApiData {
   constructor(private http:HttpClient){}
  getData(role:string):Observable<any[]> {
 switch (role) {
    case 'admin':
      return this.http.get<any[]>('https://dummyjson.com/users');
    case 'user':
      return this.http.get<any[]>('https://fakestoreapi.com/products');
    case 'manager':
      return this.http.get<any[]>('https://dummyjson.com/todos');
    case 'instructor':
      return this.http.get<any[]>('https://dummyjson.com/posts');
    default:
      return of([]);
  }
}
}
