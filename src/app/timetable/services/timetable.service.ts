import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ISession } from '../session.model';

@Injectable({
  providedIn: 'root'
})
export class TimetableService {

  constructor(private http:HttpClient) { }

  getTimetableByGroup(id:number){
    return this.http.get('http://localhost:3000/timetable/bygroup/'+id,{responseType:'json'});

  }
  addSession(session:ISession){
    return this.http.post('http://localhost:3000/timetable/',session,{responseType:'json'});
  }
  editSession(id:string,session:ISession){
    return this.http.put('http://localhost:3000/timetable/'+id,session,{responseType:'json'});
  }
  deleteSession(id:string){
    return this.http.delete('http://localhost:3000/timetable/'+id,{responseType:'json'});
  }
}
