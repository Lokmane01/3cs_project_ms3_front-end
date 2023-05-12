import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IAbsence } from '../models/absence.model';

@Injectable({
  providedIn: 'root'
})
export class AbsenceService {

  constructor(private http:HttpClient) { }

  addAbsences(absences:IAbsence[]){
    return this.http.post('http://localhost:3000/absence/multi/',absences,{responseType:'json'});
  }

  getAbsencesBySessionAndDate(id:string,date:string){
    return this.http.get('http://localhost:3000/absence/bySessionAndDate/'+id+'/'+date,{responseType:'json'});
  }
  getAbsencesByStudent(id:string){
    return this.http.get('http://localhost:3000/absence/byStudent/'+id,{responseType:'json'});
  }

}
