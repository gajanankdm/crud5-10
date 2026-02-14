import { Pipe, PipeTransform } from "@angular/core";


@Pipe({
    name:'summary'
})
export class summaryPipe implements PipeTransform{
    transform(value:string,nun:number) {
        return value.slice(0,nun)+"..."
       
    }

} 