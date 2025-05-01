import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../account.service';
import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  registerForm:FormGroup = new FormGroup({});
  submitted = false;
  errorMessages:string[] = [];

  constructor(private accountService:AccountService,
    private formBuilder: FormBuilder
  ){}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(){
    this.registerForm = this.formBuilder.group({
      firstName : ['',[Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      lastName : ['',[Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      email : ['',[Validators.required, Validators.email]],
      password : ['',[Validators.required]]

    })
  }

  register(){
    this.submitted = true;
    this.errorMessages = [];
    console.log('register the user');
    console.log(this.registerForm.value);
    if(this.registerForm.valid){
      this.accountService.register(this.registerForm.value).subscribe({
        next:(response) =>{
          console.log(response);
          this.registerForm.reset();
          this.submitted = false;
        },
        error:(error) =>{
          this.errorMessages = error;
        }
      });
    }
 
  }

}
