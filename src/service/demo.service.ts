import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { MOCK_USERS, Product } from 'src/app/model/product';
@Injectable({
  providedIn: 'root'
})
export class DemoService {
  private apiUrl = 'http://localhost:3000/products';
  private notificationUrl = 'http://localhost:3000/notifications'

  constructor(private http: HttpClient) {}

  getProducts(page = 1, limit = 10): Observable<{ items: Product[]; total: number }> {
    const params = new HttpParams()
      .set('_page', String(page))
      .set('_limit', String(limit));

    return this.http.get<Product[]>(this.apiUrl, { params, observe: 'response' }).pipe(
      map((resp: HttpResponse<Product[]>) => {
        const totalHeader = resp.headers.get('X-Total-Count');
        const total = totalHeader ? Number(totalHeader) : (resp.body ? resp.body.length : 0);
        return { items: resp.body || [], total };
      })
    );
  }
  getUsers(filter:any) {
    let filteredUsers = MOCK_USERS;

    if (filter.name) {
      filteredUsers = filteredUsers.filter(user =>
        user.name.toLowerCase().includes(filter.name!.toLowerCase())
      );
    }
    if (filter.age) {
      filteredUsers = filteredUsers.filter(user => user.age === filter.age);
    }
    if (filter.role) {
      filteredUsers = filteredUsers.filter(user =>
        user.role.toLowerCase() === filter.role!.toLowerCase()
      );
    }

    return of(filteredUsers); // simulates an API Observable
  }
  getNotifications(): Observable<any[]> {
    return this.http.get<any[]>(this.notificationUrl);
  }
}
