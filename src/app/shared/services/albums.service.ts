

import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs/internal/Observable";
import { Subject } from "rxjs/internal/Subject";
import { environment } from "src/environments/environment";
import { Itodo } from "../models/todos";
import { Iuser } from "../models/users";
import { Ialbum } from "../models/albums";


@Injectable({
    providedIn:"root"
})
export class albumsService{

    constructor(private _http:HttpClient){

    }


    BASE_URL=environment.BASE_URL
    ALBUMS_URL=`${this.BASE_URL}/albums`
    
    
      private albumssub$: Subject<Ialbum> = new Subject<Ialbum>()
        albumsob$: Observable<Ialbum> = this.albumssub$.asObservable()
    
    
        private albumsremovesub$: Subject<number> = new Subject<number>()
        albumsremoveob$: Observable<number> = this.albumsremovesub$.asObservable()
    
        private albumseditsub$: Subject<Ialbum> = new Subject<Ialbum>()
        albumseditob$: Observable<Ialbum> = this.albumseditsub$.asObservable()
    
        private albumsupdatesub$: Subject<Ialbum> = new Subject<Ialbum>()
        albumsupdateob$: Observable<Ialbum> = this.albumsupdatesub$.asObservable()




        create(obj:Ialbum){
            return this.albumssub$.next(obj)
        }
        remove(id:number){
            return this.albumsremovesub$.next(id)
        }
        edit(obj:Ialbum){
            return this.albumseditsub$.next(obj)
        }
        update(obj:Ialbum){
            return this.albumsupdatesub$.next(obj)
        }




onfetchalldata():Observable<any>{

    return this._http.get<any>(this.ALBUMS_URL)

}

oncreate(obj:Ialbum):Observable<Ialbum>{

    return this._http.post<Ialbum>(this.ALBUMS_URL,obj)

}
onremove(id:number):Observable<number>{
    let remove_url=`${this.ALBUMS_URL}/${id}`
    return this._http.delete<number>(remove_url)
}

onupdate(obj:Ialbum):Observable<Ialbum>{
    let update_url=`${this.ALBUMS_URL}/${obj.id}`
    return this._http.patch<Ialbum>(update_url,obj)
}


}