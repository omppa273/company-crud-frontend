
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from './company.service';

export interface Skill {
  id: number;
  skillName: string;
}

export interface Designation {
  id: string;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class MasterDataService {
 private apiUrl = 'https://company-crud-api.onrender.com/api/master';

  constructor(private http: HttpClient) {}

  getSkills(): Observable<ApiResponse<Skill[]>> {
    return this.http.get<ApiResponse<Skill[]>>(`${this.apiUrl}/skills`);
  }

  getDesignations(): Observable<ApiResponse<Designation[]>> {
    return this.http.get<ApiResponse<Designation[]>>(`${this.apiUrl}/designations`);
  }
}