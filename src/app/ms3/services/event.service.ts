import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEvent } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  constructor(private http:HttpClient) { }
  getAll(){
    return this.http.get('http://localhost:3000/event',{responseType:'json'});
  }
  add(event:IEvent){
    return this.http.post('http://localhost:3000/event/',event,{responseType:'json'});
  }
  edit(id:string|undefined, event:IEvent){
    return this.http.put('http://localhost:3000/event/'+id,event,{responseType:'json'});
  }
  delete(id:string|undefined){
    return this.http.delete('http://localhost:3000/event/'+id,{responseType:'json'});
  }
}
