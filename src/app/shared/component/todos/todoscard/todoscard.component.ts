import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/shared/models/todos';
import { todosService } from 'src/app/shared/services/todos.service';
import { GetconformComponent } from '../../posts/getconform/getconform.component';

@Component({
  selector: 'app-todoscard',
  templateUrl: './todoscard.component.html',
  styleUrls: ['./todoscard.component.scss']
})
export class TodoscardComponent implements OnInit {
@Input()getdata!:Itodo
  constructor( private service:todosService,
    private matdialog:MatDialog
  ) { }

  ngOnInit(): void {
  }


  onremove(id:number){
let matconfig=new MatDialogConfig()
matconfig.data=`are you suru you want to remove this is${id}`
let matconfigref=this.matdialog.open(GetconformComponent,matconfig)
matconfigref.afterClosed().subscribe(data=>{
  this.service.onremove(id).subscribe(data=>{
    this.service.remove(id)
  
  })
})
  }

  onedit(obj:Itodo){
    this.service.edit(obj)
  }
}
