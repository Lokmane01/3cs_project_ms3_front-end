import { Component, ViewChild } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import { NgForm } from '@angular/forms';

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
  id:number = 2;
  

  @ViewChild('absenceForm') absenceForm!: NgForm;
  showModal: boolean = false;

  constructor(private timetableService:TimetableService){}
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
  Add(){}
  show(id:string) {
    this.showModal = true
  }
  hide() {
    this.showModal = false
  }
}
