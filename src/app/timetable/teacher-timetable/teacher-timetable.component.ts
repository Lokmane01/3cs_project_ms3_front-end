import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import { AbsenceService } from '../services/absence.service';
import { NgForm } from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { Absence } from '../absence.model';
import { ISession } from '../session.model';

@Component({
  selector: 'app-teacher-timetable',
  templateUrl: './teacher-timetable.component.html',
  styleUrls: ['./teacher-timetable.component.css']
})
export class TeacherTimetableComponent {
  daysOfWeek: String[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  data: any[] = [];
  times: any[] = [];
  days: number[] = [];
  session_id!:string;
  AbsencesBySession:ISession[] = []
  id:number = 2;
  students:any = []
  

  @ViewChild('absenceForm') absenceForm!: NgForm;
  showModal: boolean = false;


  constructor(private timetableService:TimetableService, 
    private absenceService:AbsenceService, 
    private changeDetection: ChangeDetectorRef){}
  ngOnInit() {
    this.get(this.id);
  }
  get(id: number) {
    this.data = [];
    this.times = [];
    this.days = [];
    this.timetableService.getTimetableByTeacher(id).subscribe((data: any) => {
      let All = this.timetableService.getDataForTable(data);
      this.data = All.sessions;
      this.days = All.days;
      this.times = All.times;
    })
  }
  Add(){
    console.log(this.getFormData())
    this.absenceService.addAbsences(this.getFormData()).subscribe((res:any)=>{
      this.hide()
    })
  }
  show(id:string) {
    this.session_id = id
    this.showModal = true
  }
  hide() {
    this.showModal = false
    this.session_id = "";
    this.absenceForm.resetForm()
    this.students = []
  }
  selectDate(){
    this.absenceService.getAbsencesBySessionAndDate(this.session_id,this.absenceForm.controls['date'].value).subscribe((res:any)=>{
      this.students = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
      this.AbsencesBySession = res;
      this.changeDetection.detectChanges()
    })
  }
  getFormData():Absence[]{
    let absences:Absence[] = [];
    for(let i in this.absenceForm.controls['students_id'].value){
      let absence = new Absence();
      absence.session_id = this.session_id
      absence.student_id = this.absenceForm.controls['students_id'].value[i]
      absence.date = this.absenceForm.controls['date'].value
      absence.status = 0
      absences.push(absence)
    }
    return absences;
  }
  isAbsent(id:string){
    return this.AbsencesBySession.filter((item:any)=>{return item.student_id==id}).length > 0
  }
}
