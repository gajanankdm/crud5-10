import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ialbum } from 'src/app/shared/models/albums';
import { GetconformComponent } from '../../posts/getconform/getconform.component';
import { albumsService } from 'src/app/shared/services/albums.service';

@Component({
  selector: 'app-albumslist',
  templateUrl: './albumslist.component.html',
  styleUrls: ['./albumslist.component.scss']
})
export class AlbumslistComponent implements OnInit {
@Input()getdata!:Array<Ialbum>
  constructor( private matdilog:MatDialog,
    private service:albumsService
  ) { }

  ngOnInit(): void {
  }

  onremove(id:number){
    let matdialogeconfig=new MatDialogConfig()
    matdialogeconfig.data=`are you suru you want to delete${id}`
    let matdialogref=this.matdilog.open(GetconformComponent,matdialogeconfig)
    matdialogref.afterClosed().subscribe(data=>{
      this.service.onremove(id).subscribe(data=>{
        this.service.remove(id)
      })
    })
  }
  onedit(obj:Ialbum){
    this.service.edit(obj)
  }


}
