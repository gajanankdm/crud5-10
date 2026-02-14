import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs/internal/Observable";
import { Subject } from "rxjs/internal/Subject";
import { environment } from "src/environments/environment";
import { Itodo } from "../models/todos";
import { Ipost } from "../models/posts";

@Injectable({
    providedIn:"root"
})
export class todosService{

    constructor(private _http:HttpClient){

    }


    BASE_URL=environment.BASE_URL
    TODOS_URL=`https://jsonplaceholder.typicode.com/todos`
    
    
      private todossub$: Subject<Itodo> = new Subject<Itodo>()
        todosob$: Observable<Itodo> = this.todossub$.asObservable()
    
    
        private todosremovesub$: Subject<number> = new Subject<number>()
        todosremoveob$: Observable<number> = this.todosremovesub$.asObservable()
    
        private todoseditsub$: Subject<Itodo> = new Subject<Itodo>()
        todoseditob$: Observable<Itodo> = this.todoseditsub$.asObservable()
    
        private todosupdatesub$: Subject<Itodo> = new Subject<Itodo>()
        todosupdateob$: Observable<Itodo> = this.todosupdatesub$.asObservable()




        create(obj:Itodo){
            return this.todossub$.next(obj)
        }
        remove(id:number){
            return this.todosremovesub$.next(id)
        }
        edit(obj:Itodo){
            return this.todoseditsub$.next(obj)
        }
        update(obj:Itodo){
            return this.todosupdatesub$.next(obj)
        }




onfetchalldata():Observable<Itodo[]>{

    return this._http.get<Itodo[]>(this.TODOS_URL)

}

oncreate(obj:Itodo):Observable<Itodo>{
    return this._http.post<Itodo>(this.TODOS_URL,obj)
}


onremove(id:number):Observable<number>{
    let remove_url=`${this.TODOS_URL}/${id}`
    return this._http.delete<number>(remove_url)
}

onupdate(obj:Itodo):Observable<Itodo>{
    let update_url=`${this.TODOS_URL}/${obj.id}`
    return  this._http.patch<Itodo>(update_url,obj)
}

}