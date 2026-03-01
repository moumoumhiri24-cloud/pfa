import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Client } from '../../pages/models/client';



@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private apiUrl = 'http://localhost:3000/client';

  constructor(private http: HttpClient) {}

  // Get all clients
  getClients(): Observable<ApiResponse<Client[]>> {
    return this.http.get<ApiResponse<Client[]>>(this.apiUrl);
  }

  // Get client by id
  getClientById(id: string): Observable<ApiResponse<Client>> {
    return this.http.get<ApiResponse<Client>>(`${this.apiUrl}/${id}`);
  }

  // Create client
  createClient(data: Client): Observable<ApiResponse<Client>> {
    return this.http.post<ApiResponse<Client>>(this.apiUrl, data);
  }

  // Update client
  updateClient(id: string, data: any): Observable<ApiResponse<Client>> {
    return this.http.patch<ApiResponse<Client>>(`${this.apiUrl}/${id}`, data);
  }

  // Delete client
  deleteClientById(id: string): Observable<ApiResponse<Client>> {
    return this.http.delete<ApiResponse<Client>>(`${this.apiUrl}/${id}`);
  }
}
