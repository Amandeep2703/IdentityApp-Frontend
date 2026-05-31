import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginCredentials } from 'src/app/models/auth.model';
import { AccountService } from '../account.service';
import { SharedService } from 'src/app/shared/shared.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  submitted = false;
  errorMessages: string[] = [];

  constructor(private fb: FormBuilder, private accountService: AccountService,
    private sharedService: SharedService, private router: Router
  ) {

  }
  ngOnInit(): void {
    this.intializeFor();
  }

  intializeFor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(15)]]
    });
  }

  login() {
    this.submitted = true;
    if (this.loginForm.valid) {
      this.accountService.login(this.loginForm.value as LoginCredentials)
        .subscribe({
          next: (response: any) => {
            console.log('response is : ',response);
            this.sharedService.showNotificationModal(true, "Login Successful", response.message);
            this.router.navigateByUrl('/home');
            this.loginForm.reset();
            this.submitted = false;
          },
          error: (error) => {
            let errorMessageArr: string[] = [];

            if (error.error?.errors) {
              // Loop through validation errors
              const validationErrors = error.error.errors;
              for (const field in validationErrors) {
                if (validationErrors.hasOwnProperty(field)) {
                  // Each field may contain multiple error messages
                  errorMessageArr.push(...validationErrors[field]);
                }
              }
              this.errorMessages = errorMessageArr;
              this.sharedService.showNotificationModal(false, "Login Failed", "Validation errors occurred.");
            }
            else if (error.error?.message) {
              // Handle general error response with 'message'
              errorMessageArr.push(error.error.message);
              this.errorMessages = errorMessageArr;
              this.sharedService.showNotificationModal(false, "Login Failed", error.error.message);
            }
            else {
              // Handle any unknown error format
              this.errorMessages = ["An unexpected error occurred. Please try again."];
              this.sharedService.showNotificationModal(false, "Login Failed", "Unexpected error occurred.");
            }
          }
        });
    }
  }
}
