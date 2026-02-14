import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/shared/models/posts';
import { postService } from 'src/app/shared/services/posts.service';
import { GetconformComponent } from '../getconform/getconform.component';

@Component({
  selector: 'app-postscard',
  templateUrl: './postscard.component.html',
  styleUrls: ['./postscard.component.scss']
})
export class PostscardComponent implements OnInit {
@Input()post!:Ipost
  constructor( private matdialog:MatDialog,
    private service:postService
  ) { }

  ngOnInit(): void {
  }
  onremove(id:string):void{

let matdiaconfg=new MatDialogConfig()
matdiaconfg.data=`are you suru you want to remove it ${id}`;
matdiaconfg.width='300px';
let matdialogref=this.matdialog.open(GetconformComponent,matdiaconfg)
matdialogref.afterClosed().subscribe(flag=>{
  if(flag){

  this.service.onremove(id).subscribe(data=>{
    this.service.remove(id)
  })
    
    
  }
})


  }

  onedit(obj:Ipost){
    this.service.edit(obj)
  }


}
