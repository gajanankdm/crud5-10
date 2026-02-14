import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Itodo } from 'src/app/shared/models/todos';
import { todosService } from 'src/app/shared/services/todos.service';

@Component({
  selector: 'app-todosform',
  templateUrl: './todosform.component.html',
  styleUrls: ['./todosform.component.scss']
})
export class TodosformComponent implements OnInit {
  todoform!: FormGroup
  editobj!:Itodo
  isineditmode:boolean=false
  constructor( private sevice:todosService) { }

  ngOnInit(): void {

    this.createtoform()
    this.onedit()
    this.onupdate()

  }

  createtoform() {
    this.todoform = new FormGroup({
      userId: new FormControl(null, [Validators.required]),
    title: new FormControl(null, [Validators.required]),
     completed: new FormControl(null, [Validators.required])

    })


  }
  oncreate(){
  if(this.todoform.valid){
    let obj=this.todoform.value
    console.log((obj));
this.sevice.oncreate(obj).subscribe(data=>{
  this.sevice.create(obj)
  this.todoform.reset()
})
    
  }

  
  }

  onedit(){
    this.sevice.todoseditob$.subscribe(data=>{
      this.editobj=data
      this.todoform.patchValue(data)
      this.isineditmode=true

    })
  }

  onupdate(){
    if(this.todoform.valid){
      let obj=this.todoform.value
      console.log(obj);
      
      this.sevice.onupdate(obj).subscribe(data=>{
        this.sevice.update(obj)
        this.isineditmode=false
        this.todoform.reset()
      })
      
    }
  }



}
