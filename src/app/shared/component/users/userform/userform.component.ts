import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Iuser } from 'src/app/shared/models/users';
import { userService } from 'src/app/shared/services/users.service';

@Component({
  selector: 'app-userform',
  templateUrl: './userform.component.html',
  styleUrls: ['./userform.component.scss']
})
export class UserformComponent implements OnInit {
  editobj!: Iuser
  isineditmode: boolean = false
  userform!: FormGroup

  constructor(private userservice: userService) { }

  ngOnInit(): void {

    this.createform()
    this.onedit()

  }

  createform() {
    this.userform = new FormGroup({

      postId: new FormControl(null, [Validators.required]),
      name: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      body: new FormControl(null, [Validators.required]),


    })
  }


  onsubmit() {

    if (this.userform.valid) {
      let obj = this.userform.value
      console.log((obj));
      this.userform.reset()
      this.userservice.oncreate(obj).subscribe(data => {
        this.userservice.create(obj)
      })
    }
  }
  onedit() {
    this.userservice.userseditob$.subscribe(data => {
      this.editobj = data
      this.isineditmode=true
      this.userform.patchValue(data)
    })

  }
  onupdate(){
    if(this.userform.valid){
      let obj={...this.userform.value,id:this.editobj.id}
      this.userform.reset()
    this.isineditmode=false
    this.userservice.onupdate(obj).subscribe(data=>{
      this.userservice.update(obj)
    })
    }
  }
}
