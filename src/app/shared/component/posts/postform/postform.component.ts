import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ipost } from 'src/app/shared/models/posts';
import { postService } from 'src/app/shared/services/posts.service';

@Component({
  selector: 'app-postform',
  templateUrl: './postform.component.html',
  styleUrls: ['./postform.component.scss']
})
export class PostformComponent implements OnInit {
editobj!:Ipost
iseditmode:boolean=false
    postForm!: FormGroup;

  constructor(private fb: FormBuilder,
    private service:postService
  ) {}

  ngOnInit(): void {
    this.postForm = this.fb.group({
      userId: [null, Validators.required],
      title: ['', Validators.required],
      body: ['', Validators.required]
    });
    this.onedit()
  }

  onSubmit() {
    if (this.postForm.valid) {
    let obj={...this.postForm.value
    }
    console.log(obj);
    this.service.oncreate(obj).subscribe(data=>{
      this.service.create(obj)
    })
    
      this.postForm.reset();
    }
  }

  onedit(){
    this.service.postseditob$.subscribe(data=>{
      this.editobj=data
      this.postForm.patchValue(data)
      this.iseditmode=true
    })
  }
  
onupdate(){
  if(this.postForm.valid){
    let obj={...this.postForm.value,
      id:this.editobj.id
    }
    this.postForm.reset()
    this.service.onupdate(obj).subscribe(data=>{
      this.service.update(obj)
      this.iseditmode=false
    })
  }
}

  }









  