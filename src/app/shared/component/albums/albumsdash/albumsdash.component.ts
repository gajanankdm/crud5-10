import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Ialbum } from 'src/app/shared/models/albums';
import { albumsService } from 'src/app/shared/services/albums.service';

@Component({
  selector: 'app-albumsdash',
  templateUrl: './albumsdash.component.html',
  styleUrls: ['./albumsdash.component.scss']
})
export class AlbumsdashComponent implements OnInit {
albumsArr:Array<Ialbum>=[]
  constructor( private service:albumsService,
    private snackbar:MatSnackBar
  ) { }

  ngOnInit(): void {
    this.fetchall()
    this.onremove()
    this.oncreate()
    this.update()
  }

  fetchall(){
    this.service.onfetchalldata().subscribe(data=>{
      this.albumsArr=data
      console.log(data);
      
    })
  }

  oncreate(){

    this.service.albumsob$.subscribe(data=>{
      this.albumsArr.unshift(data)
      this.snackbar.open('data is created successfully !!','Close',
        {
          horizontalPosition:'left',
          verticalPosition:'top',
          duration:2000
        }
      )
    })
  }
onremove(){
  this.service.albumsremoveob$.subscribe(data=>{
    let getindex=this.albumsArr.findIndex(a=>a.id===data)
    this.albumsArr.splice(getindex,1)
    this.snackbar.open('data is deleted successfully !!','Close',
        {
          horizontalPosition:'left',
          verticalPosition:'top',
          duration:2000
        }
      )
  })
}

update(){
  this.service.albumsupdateob$.subscribe(data=>{
    let getindex=this.albumsArr.findIndex(a=>a.id===data.id)
    this.albumsArr[getindex]=data
    this.snackbar.open('data is updated successfully !!','Close',
        {
          horizontalPosition:'left',
          verticalPosition:'top',
          duration:2000
        }
      )
  })
}

}
