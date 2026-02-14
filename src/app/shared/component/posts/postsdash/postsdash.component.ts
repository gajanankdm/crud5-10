import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Ipost } from 'src/app/shared/models/posts';
import { postService } from 'src/app/shared/services/posts.service';

@Component({
  selector: 'app-postsdash',
  templateUrl: './postsdash.component.html',
  styleUrls: ['./postsdash.component.scss']
})
export class PostsdashComponent implements OnInit {
postArr:Array<Ipost>=[]
  constructor( private postservice:postService,
    private snackbar:MatSnackBar
  ) { }

  ngOnInit(): void {

    this.fetchall()
    this.oncreate()
    this.remove()
    this.onupdate()
  }

fetchall(){
  this.postservice.fechalldata().subscribe(data=>{
    this.postArr=data
    console.log(data)
  })
}

oncreate(){
  this.postservice.postsob$.subscribe(data=>{
    this.postArr.unshift(data)
      this.snackbar.open('post is create  successfully !!','Close',{
    horizontalPosition:'left',
    verticalPosition:'top',
    duration:3000
  }
  )
    
  })

}
remove(){

  this.postservice.postsremoveob$.subscribe(data=>{
    let getindex=this.postArr.findIndex(a=>a.id===data)
    this.postArr.splice(getindex,1)
    this.snackbar.open('post is remove   successfully !!','Close',{
    horizontalPosition:'left',
    verticalPosition:'top',
    duration:3000
  })
  })
}

onupdate(){
  this.postservice.postsupdateob$.subscribe(data=>{
    let getindex=this.postArr.findIndex(a=>a.id===data.id)
    this.postArr[getindex]=data
    this.snackbar.open('post is updated  successfully !!','Close',{
    horizontalPosition:'left',
    verticalPosition:'top',
    duration:3000
  })
  })
}

trackbyId(index:number,obj:Ipost){
  return obj.id
}

}
