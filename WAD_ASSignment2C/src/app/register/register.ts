import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, FormArray, FormControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth';

// Custom Validator for Age 18-60
function ageValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const dob = new Date(control.value);
  const today = new Date();
  
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  if (age < 18 || age > 60) {
    return { invalidAge: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;
  errorMessage: string = '';
  hobbiesList = ['Singing', 'Drawing'];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[A-Za-z ]+')]],
      mobile: ['', [Validators.required, Validators.pattern('[6-9][0-9]{9}')]],
      email: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9._%+-]+@gmail\\.com')]],
      password: ['', [Validators.required, Validators.pattern('(?=.*[A-Z])(?=.*[0-9])(?=.*[#@$]).{8,}')]],
      dob: ['', [Validators.required, ageValidator]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      gender: ['', Validators.required],
      hobbies: this.fb.array([]),
      otherHobbySelected: [false],
      otherHobbyText: ['']
    });
  }

  onHobbyChange(e: any) {
    const hobbiesArray: FormArray = this.registerForm.get('hobbies') as FormArray;
    if (e.target.checked) {
      hobbiesArray.push(new FormControl(e.target.value));
    } else {
      let i: number = 0;
      hobbiesArray.controls.forEach((item: any) => {
        if (item.value == e.target.value) {
          hobbiesArray.removeAt(i);
          return;
        }
        i++;
      });
    }
  }

  onOtherHobbyChange(e: any) {
    this.registerForm.get('otherHobbySelected')?.setValue(e.target.checked);
  }

  onSubmit() {
    if (this.registerForm.valid) {
      let formValue = { ...this.registerForm.value };
      
      // Process hobbies
      let finalHobbies = [...formValue.hobbies];
      if (formValue.otherHobbySelected && formValue.otherHobbyText.trim() !== '') {
        finalHobbies.push(formValue.otherHobbyText.trim());
      }
      
      formValue.hobbies = finalHobbies;
      
      // Clean up helper fields before saving mapping to User type
      delete formValue.otherHobbySelected;
      delete formValue.otherHobbyText;

      const success = this.authService.register(formValue);
      if (success) {
        this.router.navigate(['/login']);
      } else {
        this.errorMessage = 'Email is already registered!';
      }
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
