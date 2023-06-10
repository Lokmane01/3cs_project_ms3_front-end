import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MsService {

  constructor(private http:HttpClient) { }  
  
  getLevels(){
    return this.http.get('http://localhost:8080/niveaux',{responseType:'json'});
  }  
  getYearsByLevel(id:string){
    return this.http.get('http://localhost:8080/niveaux/'+id+'/annees',{responseType:'json'});
  }
  getGroupsByYear(id:string){
    return this.http.get('http://localhost:8080/annees/'+id+'/groupes',{responseType:'json'});
  }
  getCoursesByAnnee(id:string){
    return this.http.get('http://localhost:8080/annees/'+id+'/cours',{responseType:'json'});
  }
  getStudentsByGroupe(id:string){
    return this.http.get('http://localhost:9040/api/etudiants/etudiant/groupe/'+id,{responseType:'json'});
  }
  getTeachersByLevel(id:string){
    return this.http.get('http://localhost:9040/api/etudiants/enseignant/niveau/'+id,{responseType:'json'});
  }
  getStudent(id:string){
    return this.http.get('http://localhost:9040/api/etudiants/'+id,{responseType:'json'});
  }
}
