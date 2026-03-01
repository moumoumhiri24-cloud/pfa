import { Injectable } from '@angular/core';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RequestsService {

  baseUrl = "http://localhost:3000/" ;


  constructor(private http: HttpClient, protected Auth: AuthService) { }



  post(uri: string, data: any){
    return this.http.post<any>(this.baseUrl + uri, data  );
  }

  patch(uri: string, data: any){
    return this.http.patch<any>(this.baseUrl + uri, data  );

  }

  get(uri: string){
    return this.http.get<any>(this.baseUrl + uri  );
  }

  delete(uri: string) {
    return this.http.delete<any>(this.baseUrl + uri);
  }

  getFile(uri: string): Observable<Blob> {
    return this.http.get(this.baseUrl + uri, { responseType: 'blob' });
  }
  
}
