import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from "rxjs";
import { ApiResponse, Pack } from '../../pages/models/pack';

@Injectable({
  providedIn: 'root'
})

export class PackService {

  private apiUrl = "http://localhost:3000/pack";

  constructor(private http: HttpClient) {}

   getPack(): Observable<ApiResponse<Pack[]>> {
    return this.http.get<ApiResponse<Pack[]>>(this.apiUrl);           
  }

  getPackById(id: string): Observable<ApiResponse<Pack>> {
    return this.http.get<ApiResponse<Pack>>(`${this.apiUrl}/${id}`);        
  }

  createPack(pack: any): Observable<ApiResponse<Pack[]>> {
      return this.http.post<ApiResponse<Pack[]>>(`${this.apiUrl}/add`, pack);     
    }

  updatePackById(id: string,pack: any): Observable<ApiResponse<Pack>> {
    return this.http.patch<ApiResponse<Pack>>(`${this.apiUrl}/${id}`, pack);  
  }

  deletePackById(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`);
  }

}
  