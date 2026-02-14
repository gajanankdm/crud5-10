import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Ipost } from "../models/posts";
import { Subject } from "rxjs/internal/Subject";
import { Observable } from "rxjs/internal/Observable";

@Injectable({
    providedIn:'root'
})
export class postService{

constructor(private _http:HttpClient){

}


BASE_URL=environment.BASE_URL
POST_URL=`https://jsonplaceholder.typicode.com/posts`


  private postssub$: Subject<Ipost> = new Subject<Ipost>()
    postsob$: Observable<Ipost> = this.postssub$.asObservable()


    private postsremovesub$: Subject<string> = new Subject<string>()
    postsremoveob$: Observable<string> = this.postsremovesub$.asObservable()

    private postseditsub$: Subject<Ipost> = new Subject<Ipost>()
    postseditob$: Observable<Ipost> = this.postseditsub$.asObservable()

    private postsupdatesub$: Subject<Ipost> = new Subject<Ipost>()
    postsupdateob$: Observable<Ipost> = this.postsupdatesub$.asObservable()









   update(obj: Ipost) {
        return this.postsupdatesub$.next(obj)
    }

    edit(obj: Ipost) {
        return this.postseditsub$.next(obj)

    }
    remove(id: string) {
        return this.postsremovesub$.next(id)
    }

    create(obj: Ipost) {
        return this.postssub$.next(obj)
    }




fechalldata():Observable<Ipost[]>{

    return this._http.get<Ipost[]>(this.POST_URL)

}



    oncreate(obj: Ipost): Observable<Ipost> {
        return this._http.post<Ipost>(this.POST_URL, obj)
    }



    onremove(id:string):Observable<any>{
    let remove_url=`${this.BASE_URL}/posts/${id}`
    return this._http.delete<any>(remove_url)
    }

    onupdate(obj:Ipost):Observable<Ipost>{
        let update_url=`${this.BASE_URL}/posts/${obj.id}`

        return this._http.patch<Ipost>(update_url,obj)
    }

  

  


}



















