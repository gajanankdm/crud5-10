import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Ialbum } from 'src/app/shared/models/albums';
import { albumsService } from 'src/app/shared/services/albums.service';
import { userService } from 'src/app/shared/services/users.service';

@Component({
  selector: 'app-albumsform',
  templateUrl: './albumsform.component.html',
  styleUrls: ['./albumsform.component.scss']
})
export class AlbumsformComponent implements OnInit {
albulmsform!:FormGroup
editobj!:Ialbum
editmode:boolean=false
  constructor( private service:albumsService) { }

  ngOnInit(): void {
    this.createform()
    this.onedit()
    this.onsubmit()
  }

createform(){
  this.albulmsform=new FormGroup({
userId:new FormControl(null,[Validators.required]),
title:new FormControl(null,[Validators.required])
  })
}

onsubmit(){
  if(this.albulmsform.valid){
    let obj=this.albulmsform.value
    console.log(obj);
    
    this.service.oncreate(obj).subscribe(data=>{
      this.service.create(obj)
    })
  }
}

onedit(){
  this.service.albumseditob$.subscribe(data=>{
this.editobj=data
this.editmode=true
this.albulmsform.patchValue(data)
  })
}

onupdate(){
  if(this.albulmsform.valid){
    let obj={...this.albulmsform.value,
      id:this.editobj.id
    }
    this.editmode=false
    this.albulmsform.reset()
    this.service.onupdate(obj).subscribe(data=>{
      this.service.update(obj)
    })
  }
}



}
