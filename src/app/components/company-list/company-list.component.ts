
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CompanyService, Company } from '../../services/company.service';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './company-list.component.html',
  styleUrl: './company-list.component.css'
})
export class CompanyListComponent implements OnInit {
  companies: Company[] = [];
  loading = false;
  error: string | null = null;

  constructor(private companyService: CompanyService) {}

  ngOnInit(): void {
    this.loadCompanies();
  }

  loadCompanies(): void {
    this.loading = true;
    this.error = null;

    this.companyService.getAllCompanies().subscribe({
      next: (response) => {
        this.companies = response.data;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load companies. Please try again.';
        this.loading = false;
        console.error('Error loading companies:', error);
      }
    });
  }

  deleteCompany(id: number, companyName: string): void {
    if (confirm(`Are you sure you want to delete "${companyName}"?`)) {
      this.loading = true;

      this.companyService.deleteCompany(id).subscribe({
        next: (response) => {
          this.loadCompanies(); 
          alert('Company deleted successfully!');
        },
        error: (error) => {
          this.error = 'Failed to delete company. Please try again.';
          this.loading = false;
          console.error('Error deleting company:', error);
        }
      });
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  trackByCompanyId(index: number, company: Company): number {
    return company.id || index;
  }
}