import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../account.service';
import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs';
import { SharedService } from 'src/app/shared/shared.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  registerForm: FormGroup = new FormGroup({});
  submitted:boolean = false;
  errorMessages: string[] = [];

  constructor(private accountService: AccountService,
    private formBuilder: FormBuilder,
    private sharedService: SharedService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    this.registerForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      lastName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(15)]],

    })
  }

  register() {
    this.submitted = true;
    this.errorMessages = [];
    if (this.registerForm.valid) {
      this.accountService.register(this.registerForm.value).subscribe({
        next: (response: any) => {
          this.sharedService.showNotificationModal(true, "Registration Successful", response.message);
          this.router.navigateByUrl('/account/login');
          this.registerForm.reset();
          this.submitted = false;
        },
        error: (error) => {
          let errorMessageArr: string[] = [];

          if (error.error?.errors) {
            const validationErrors = error.error.errors;
            for (const field in validationErrors) {
              if (validationErrors.hasOwnProperty(field)) {
                errorMessageArr.push(...validationErrors[field]);
              }
            }
            this.errorMessages = errorMessageArr;
            // this.sharedService.showNotificationModal(false, "Registration Failed", "Please fix the errors and try again.");
          }
          else if (error.error?.message) {
            errorMessageArr.push(error.error.message);
            this.errorMessages = errorMessageArr;
            // this.sharedService.showNotificationModal(false, "Registration Failed", "Please fix the errors and try again.");
          }
          else {
            // Handle any unknown error format
            this.errorMessages = ["An unexpected error occurred. Please try again."];
            // this.sharedService.showNotificationModal(false, "Registration Failed", "Please fix the errors and try again.");
          }
        }
      });
    }

  }

}
