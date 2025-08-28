
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { CompanyService, Company, Employee } from '../../services/company.service';
import { MasterDataService, Skill, Designation } from '../../services/master-data.service';

@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './company-form.component.html',
  styleUrl: './company-form.component.css'
})
export class CompanyFormComponent implements OnInit {
  companyForm!: FormGroup;
  skills: Skill[] = [];
  designations: Designation[] = [];
  loading = false;
  error: string | null = null;
  isEditMode = false;
  companyId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private masterDataService: MasterDataService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    console.log('Component initializing...');
    this.loadMasterData();
    this.checkEditMode();
    
  
    setTimeout(() => {
      console.log('After init - Employees count:', this.employees.length);
    }, 100);
  }

  initializeForm(): void {
    this.companyForm = this.fb.group({
      companyName: ['', [Validators.required, Validators.maxLength(50)]],
      address: [''],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.maxLength(15)]],
      empInfo: this.fb.array([])
    });
  }

  get employees(): FormArray {
    return this.companyForm.get('empInfo') as FormArray;
  }

  
  getEmployeeGroup(index: number): FormGroup {
    return this.employees.at(index) as FormGroup;
  }

  createEmployeeFormGroup(): FormGroup {
    return this.fb.group({
      empName: ['', [Validators.required, Validators.maxLength(25)]],
      designation: ['', Validators.required],
      joinDate: ['', [Validators.required, this.pastDateValidator]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      phoneNumber: ['', [Validators.required, Validators.maxLength(15)]],
      skillInfo: this.fb.array([]),
      educationInfo: this.fb.array([])
    });
  }

  pastDateValidator(control: any) {
    if (control.value) {
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate >= today) {
        return { pastDate: true };
      }
    }
    return null;
  }

  addEmployee(): void {
    console.log('Adding employee...');
    const employeeGroup = this.createEmployeeFormGroup();
    this.employees.push(employeeGroup);
    
   
    const newEmployeeIndex = this.employees.length - 1;
    this.addSkill(newEmployeeIndex);
    this.addEducation(newEmployeeIndex);
    
    console.log('Employee added. Total employees:', this.employees.length);
  }

  removeEmployee(index: number): void {
    console.log('Removing employee at index:', index);
    if (this.employees.length > 0) { 
      this.employees.removeAt(index);
    }
    console.log('Employee removed. Total employees:', this.employees.length);
  }

  getSkills(employeeIndex: number): FormArray {
    const employee = this.employees.at(employeeIndex);
    if (!employee) return this.fb.array([]);
    return employee.get('skillInfo') as FormArray;
  }

  getEducation(employeeIndex: number): FormArray {
    const employee = this.employees.at(employeeIndex);
    if (!employee) return this.fb.array([]);
    return employee.get('educationInfo') as FormArray;
  }

  addSkill(employeeIndex: number): void {
    console.log('Adding skill to employee:', employeeIndex);
    const skillGroup = this.fb.group({
      skillName: ['', Validators.required],
      skillRating: [1, [Validators.required, Validators.min(1), Validators.max(5)]]
    });
    this.getSkills(employeeIndex).push(skillGroup);
  }

  removeSkill(employeeIndex: number, skillIndex: number): void {
    const skills = this.getSkills(employeeIndex);
    if (skills.length > 0) {  
      skills.removeAt(skillIndex);
    }
  }

  addEducation(employeeIndex: number): void {
    console.log('Adding education to employee:', employeeIndex);
    const educationGroup = this.fb.group({
      instituteName: ['', [Validators.required, Validators.maxLength(50)]],
      courseName: ['', [Validators.required, Validators.maxLength(25)]],
      completedYear: ['', [Validators.required, this.completedYearValidator]]
    });
    this.getEducation(employeeIndex).push(educationGroup);
  }

  removeEducation(employeeIndex: number, educationIndex: number): void {
    const education = this.getEducation(employeeIndex);
    if (education.length > 0) {  
      education.removeAt(educationIndex);
    }
  }

  completedYearValidator(control: any) {
    if (control.value) {
      const pattern = /^[A-Za-z]{3} \d{4}$/;
      if (!pattern.test(control.value)) {
        return { invalidFormat: true };
      }
    }
    return null;
  }

  loadMasterData(): void {
    console.log('Loading master data...');
    
   
    this.masterDataService.getSkills().subscribe({
      next: (response) => {
        this.skills = response.data;
        console.log('Skills loaded:', this.skills.length);
      },
      error: (error) => {
        console.error('Error loading skills:', error);
      
        this.skills = [
          { id: 1, skillName: 'JavaScript' },
          { id: 2, skillName: 'Angular' },
          { id: 3, skillName: 'React' },
          { id: 4, skillName: 'Node.js' },
          { id: 5, skillName: 'HTML' },
          { id: 6, skillName: 'CSS' }
        ];
      }
    });

 
    this.masterDataService.getDesignations().subscribe({
      next: (response) => {
        this.designations = response.data;
        console.log('Designations loaded:', this.designations.length);
      },
      error: (error) => {
        console.error('Error loading designations:', error);
        
        this.designations = [
          { id: 'Developer', name: 'Developer' },
          { id: 'Manager', name: 'Manager' },
          { id: 'System Admin', name: 'System Admin' },
          { id: 'Team Lead', name: 'Team Lead' },
          { id: 'PM', name: 'PM' }
        ];
      }
    });
  }

  checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.companyId = Number(idParam);
      this.isEditMode = true;
      this.loadCompanyData(this.companyId);
    } else {
     
      console.log('New company mode - adding default employee');
      this.addEmployee();
    }
  }

  loadCompanyData(id: number): void {
    this.loading = true;
    this.companyService.getCompanyById(id).subscribe({
      next: (response) => {
        this.populateForm(response.data);
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load company data';
        this.loading = false;
        console.error('Error loading company data:', error);
      }
    });
  }

  populateForm(company: Company): void {
    this.companyForm.patchValue({
      companyName: company.companyName,
      address: company.address,
      email: company.email,
      phoneNumber: company.phoneNumber
    });

 
    while (this.employees.length !== 0) {
      this.employees.removeAt(0);
    }

   
    if (company.empInfo && company.empInfo.length > 0) {
      company.empInfo.forEach(emp => {
        const empGroup = this.createEmployeeFormGroup();
        empGroup.patchValue({
          empName: emp.empName,
          designation: emp.designation,
          joinDate: emp.joinDate,
          email: emp.email,
          phoneNumber: emp.phoneNumber
        });

        
        if (emp.skillInfo && emp.skillInfo.length > 0) {
          emp.skillInfo.forEach(skill => {
            const skillGroup = this.fb.group({
              skillName: [skill.skillName, Validators.required],
              skillRating: [skill.skillRating, [Validators.required, Validators.min(1), Validators.max(5)]]
            });
            (empGroup.get('skillInfo') as FormArray).push(skillGroup);
          });
        } else {
         
          this.addSkill(this.employees.length);
        }

       
        if (emp.educationInfo && emp.educationInfo.length > 0) {
          emp.educationInfo.forEach(edu => {
            const eduGroup = this.fb.group({
              instituteName: [edu.instituteName, [Validators.required, Validators.maxLength(50)]],
              courseName: [edu.courseName, [Validators.required, Validators.maxLength(25)]],
              completedYear: [edu.completedYear, [Validators.required, this.completedYearValidator]]
            });
            (empGroup.get('educationInfo') as FormArray).push(eduGroup);
          });
        } else {
        
          this.addEducation(this.employees.length);
        }

        this.employees.push(empGroup);
      });
    }

    if (this.employees.length === 0) {
      this.addEmployee();
    }
  }

  onSubmit(): void {
    if (this.companyForm.valid) {
      this.loading = true;
      this.error = null;

      const formValue = this.companyForm.value;
      console.log('Submitting form:', formValue);

      if (this.isEditMode && this.companyId) {
        this.companyService.updateCompany(this.companyId, formValue).subscribe({
          next: (response) => {
            alert('Company updated successfully!');
            this.router.navigate(['/companies']);
          },
          error: (error) => {
            this.error = 'Failed to update company. Please check your data and try again.';
            this.loading = false;
            console.error('Error updating company:', error);
          }
        });
      } else {
        this.companyService.createCompany(formValue).subscribe({
          next: (response) => {
            alert('Company details saved successfully!');
            this.router.navigate(['/companies']);
          },
          error: (error) => {
            this.error = 'Failed to create company. Please check your data and try again.';
            this.loading = false;
            console.error('Error creating company:', error);
          }
        });
      }
    } else {
      this.markFormGroupTouched(this.companyForm);
      this.error = 'Please fill in all required fields correctly.';
      console.log('Form is invalid:', this.companyForm.errors);
    }
  }

  markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  isFieldInvalid(fieldName: string, formGroup?: FormGroup): boolean {
    const group = formGroup || this.companyForm;
    const field = group.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  
  isEmployeeFieldInvalid(employeeIndex: number, fieldName: string): boolean {
    const employeeGroup = this.getEmployeeGroup(employeeIndex);
    return this.isFieldInvalid(fieldName, employeeGroup);
  }

  getFieldError(fieldName: string, formGroup?: FormGroup): string {
    const group = formGroup || this.companyForm;
    const field = group.get(fieldName);
    
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['maxlength']) return `${fieldName} is too long`;
      if (field.errors['min']) return 'Rating must be at least 1';
      if (field.errors['max']) return 'Rating must not exceed 5';
      if (field.errors['pastDate']) return 'Join date must be in the past';
      if (field.errors['invalidFormat']) return 'Format should be "Mar 2021"';
    }
    
    return '';
  }

  
  getEmployeeFieldError(employeeIndex: number, fieldName: string): string {
    const employeeGroup = this.getEmployeeGroup(employeeIndex);
    return this.getFieldError(fieldName, employeeGroup);
  }

  cancel(): void {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      this.router.navigate(['/companies']);
    }
  }

  
  clearAllEmployees(): void {
    console.log('Clearing all employees...');
    while (this.employees.length > 0) {
      this.employees.removeAt(0);
    }
    console.log('All employees cleared. Count:', this.employees.length);
    this.error = null; 
  }
}