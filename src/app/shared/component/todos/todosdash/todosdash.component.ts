import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/shared/models/todos';
import { todosService } from 'src/app/shared/services/todos.service';

@Component({
  selector: 'app-todosdash',
  templateUrl: './todosdash.component.html',
  styleUrls: ['./todosdash.component.scss']
})
export class TodosdashComponent implements OnInit {
  todoArr: Array<Itodo> = []
  constructor(private servie: todosService,
    private snackbar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.fetchall()
    this.create()
    this.onremove()
    this.onupdate()
  }

  fetchall() {
    this.servie.onfetchalldata().subscribe(data => {
      this.todoArr = data
    })
  }

  create() {
    this.servie.todosob$.subscribe(data => {
      this.todoArr.unshift(data)
      this.snackbar.open('todo is created successfully!!!', 'Close', {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 2000
      })
    })
  }
  onremove() {
    this.servie.todosremoveob$.subscribe(data => {
      let getindex = this.todoArr.findIndex(a => a.id === data)
      this.todoArr.splice(getindex, 1)


      this.snackbar.open('todo is removed successfully!!!', 'Close', {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 2000
      })
    })

  }

  trackById(index: number, obj: Itodo) {
    return obj.id
  }


  onupdate() {
    this.servie.todosupdateob$.subscribe(data => {
      let getindex = this.todoArr.findIndex(a => a.id === data.id)
      this.todoArr[getindex] = data
          this.snackbar.open('todo is updated successfully!!!', 'Close', {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 2000
    })
    })


  }

}
