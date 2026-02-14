import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs/internal/Observable";
import { Subject } from "rxjs/internal/Subject";
import { environment } from "src/environments/environment";
import { Itodo } from "../models/todos";
import { Iuser } from "../models/users";


@Injectable({
    providedIn:"root"
})
export class userService{

    constructor(private _http:HttpClient){

    }


    BASE_URL=environment.USERS_URL
    
    
      private userssub$: Subject<Iuser> = new Subject<Iuser>()
        usersob$: Observable<Iuser> = this.userssub$.asObservable()
    
    
        private usersremovesub$: Subject<number> = new Subject<number>()
        usersremoveob$: Observable<number> = this.usersremovesub$.asObservable()
    
        private userseditsub$: Subject<Iuser> = new Subject<Iuser>()
        userseditob$: Observable<Iuser> = this.userseditsub$.asObservable()
    
        private usersupdatesub$: Subject<Iuser> = new Subject<Iuser>()
        usersupdateob$: Observable<Iuser> = this.usersupdatesub$.asObservable()




        create(obj:Iuser){
            return this.userssub$.next(obj)
        }
        remove(id:number){
            return this.usersremovesub$.next(id)
        }
        edit(obj:Iuser){
            return this.userseditsub$.next(obj)
        }
        update(obj:Iuser){
            return this.usersupdatesub$.next(obj)
        }




onfetchalldata():Observable<any>{

    return this._http.get<any>(this.BASE_URL)

}

oncreate(obj:Iuser):Observable<Iuser>{
    return this._http.post<Iuser>(this.BASE_URL,obj)
}


onremove(id:number):Observable<number>{
    let remove_url=`${this.BASE_URL}/${id}`
    return this._http.delete<number>(remove_url)
}

onupdate(obj:Iuser):Observable<Iuser>{
    let update_url=`${this.BASE_URL}/${obj.id}`
    return this._http.patch<Iuser>(update_url,obj)
}


}