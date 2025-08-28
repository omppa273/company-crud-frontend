

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces
export interface Company {
  id?: number;
  companyName: string;
  address?: string;
  email: string;
  phoneNumber: string;
  empInfo?: Employee[];
  createdAt?: string;
}

export interface Employee {
  id?: number;
  empName: string;
  designation: string;
  joinDate: string;
  email: string;
  phoneNumber: string;
  skillInfo?: EmployeeSkill[];
  educationInfo?: Education[];
}

export interface EmployeeSkill {
  skillName: string;
  skillRating: number;
}

export interface Education {
  instituteName: string;
  courseName: string;
  completedYear: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
private apiUrl = 'https://company-crud-api.onrender.com/api/companies';

  constructor(private http: HttpClient) {}

  getAllCompanies(): Observable<ApiResponse<Company[]>> {
    return this.http.get<ApiResponse<Company[]>>(this.apiUrl);
  }

  getCompanyById(id: number): Observable<ApiResponse<Company>> {
    return this.http.get<ApiResponse<Company>>(`${this.apiUrl}/${id}`);
  }

  createCompany(company: Company): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(this.apiUrl, company);
  }

  updateCompany(id: number, company: Company): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(`${this.apiUrl}/${id}`, company);
  }

  deleteCompany(id: number): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(`${this.apiUrl}/${id}`);
  }
}