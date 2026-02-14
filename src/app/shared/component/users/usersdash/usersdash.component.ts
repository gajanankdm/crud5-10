import { Component, OnInit } from '@angular/core';
import { Iuser } from 'src/app/shared/models/users';
import { userService } from 'src/app/shared/services/users.service';

@Component({
  selector: 'app-usersdash',
  templateUrl: './usersdash.component.html',
  styleUrls: ['./usersdash.component.scss']
})
export class UsersdashComponent implements OnInit {
userArr:Array<Iuser>=[]
  constructor( private service:userService) { }

  ngOnInit(): void {
    this.fetchdata()
    this.create()
    this.remove()
    this.update()
  }

fetchdata(){
  this.service.onfetchalldata().subscribe(data=>{
    this.userArr=data
    console.log(this.userArr)
  })

  
}

create(){
  this.service.usersob$.subscribe(data=>{
    this.userArr.unshift(data)
    
  })
}

remove(){
  this.service.usersremoveob$.subscribe(data=>{
    let getindex=this.userArr.findIndex(a=>a.id===data)
    this.userArr.splice(getindex,1)
  })
}
update(){
  this.service.usersupdateob$.subscribe(data=>{
    let getindex=this.userArr.findIndex(a=>a.id===data.id)
    this.userArr[getindex]=data
  })
}


}
