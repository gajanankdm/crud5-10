import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Iuser } from 'src/app/shared/models/users';
import { GetconformComponent } from '../../posts/getconform/getconform.component';
import { userService } from 'src/app/shared/services/users.service';

@Component({
  selector: 'app-usercard',
  templateUrl: './usercard.component.html',
  styleUrls: ['./usercard.component.scss']
})
export class UsercardComponent implements OnInit {
@Input()getdata!:Iuser
  constructor( private matdilog:MatDialog,
    private service:userService
  ) { }

  ngOnInit(): void {
  }

  fetchalldata(){
    
  }
  onremove(id:number){
    let matconfig=new MatDialogConfig()
    matconfig.data=`are u suru u want to remove it ${id}`
    let matdialogref=this.matdilog.open(GetconformComponent,matconfig)
    matdialogref.afterClosed().subscribe(data=>{
      this.service.onremove(id).subscribe(data=>{
        this.service.remove(id)
      })
    })
  }


  onedit(obj:Iuser){
    this.service.edit(obj)
  }
}
