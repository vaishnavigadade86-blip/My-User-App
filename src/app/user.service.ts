import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable, OnInit } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  //private apiUrl='http://localhost:3001/users';
  private api='http://localhost:8080/users';
  //private api = 'http://localhost:8080/api/users';



  constructor(private http:HttpClient) { }

   getUsers():Observable<any>
  {
    // return this.http.get("https://jsonplaceholder.typicode.com/users")
    return this.http.get(this.api)
  }
  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.api}/${id}`);
  }

  addUser(user: any): Observable<any> {
    return this.http.post(this.api, user);
  }

  updateUser(id: string, user: any): Observable<any> {
    return this.http.put(`${this.api}/${id}`, user);
  }

  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

}
