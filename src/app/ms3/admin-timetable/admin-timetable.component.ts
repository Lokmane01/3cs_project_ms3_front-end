import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import { ClassroomService } from '../services/classroom.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { Session } from '../session.model';

@Component({
  selector: 'app-admin-timetable',
  templateUrl: './admin-timetable.component.html',
  styleUrls: ['./admin-timetable.component.css']
})
export class AdminTimetableComponent implements OnInit {
  daysOfWeek: String[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  data: any[] = [];
  times: any[] = [];
  days: number[] = [];
  classrooms:any = [];
  id: number = -1;
  sessionID!:string;

  @ViewChild('sessionForm') sessionForm!: NgForm;
  showModal: boolean = false;
  ModalAdd:boolean = true;
  constructor(private route: ActivatedRoute, private router: Router, private changeDetection: ChangeDetectorRef, private timetableService: TimetableService, private classroomService: ClassroomService) { }
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (this.id > 0)
      this.get(this.id);
    this.classroomService.getAll().subscribe((res)=>{
      this.classrooms = res
    })
  }

  edit(){
    let session = this.getFormData();
    this.timetableService.editSession(this.sessionID,session).subscribe((err)=>{
      this.hide()
      console.log(err)
      this.sessionForm.reset()
      this.get(this.id)
    })
  }
  delete(id:string){
    this.timetableService.deleteSession(id).subscribe(()=>{
      this.get(this.id)
    })
  }
  save() {
    let session = this.getFormData();
    this.timetableService.addSession(session).subscribe((err) => {
      this.hide()
      this.get(this.id)
    })
  }
  get(id: number) {
    this.data = [];
    this.times = [];
    this.days = [];
    this.timetableService.getTimetableByGroup(id).subscribe((data: any) => {
      let All = this.timetableService.getDataForTable(data);
      this.data = All.sessions;
      this.days = All.days;
      this.times = All.times;
      this.changeDetection.detectChanges();
    })
  }

  getClassroomName(id:string):string{
    let classroom = this.classrooms.find((item:any)=>{return item._id == id})
    if(classroom)
      return classroom.name
    else 
      return ""
  }

  
  public nav(event: any) {
    this.id = event.target.value;
    if (this.id > 0) {
      this.router.navigate(['admin', 'timetable', this.id]);
      this.get(this.id);
    } else {
      this.router.navigate(['admin', 'timetable']);
      this.data = [];
      this.changeDetection.detectChanges();
    }
  }
  show() {
    this.showModal = true
    this.ModalAdd = true
  }
  hide() {
    this.showModal = false
    this.sessionForm.reset()
  }
  showEditModal(id:string,day:number){
    this.sessionID = id
    this.ModalAdd = false
    this.showModal = true
    let i = this.data[day].findIndex((item:any) => { return item._id==id })
    
    this.sessionForm.controls['course_id'].setValue(this.data[day][i].course_id);
    this.sessionForm.controls['teacher_id'].setValue(this.data[day][i].teacher_id);
    this.sessionForm.controls['classroom_id'].setValue(this.data[day][i].classroom_id);
    this.sessionForm.controls['day'].setValue(this.data[day][i].day);
    this.sessionForm.controls['type'].setValue(this.data[day][i].type);
    this.sessionForm.controls['timeStartH'].setValue(this.data[day][i].start_time.split(':')[0])
    this.sessionForm.controls['timeStartM'].setValue(this.data[day][i].start_time.split(':')[1]);
    this.sessionForm.controls['timeEndH'].setValue(this.data[day][i].end_time.split(':')[0])
    this.sessionForm.controls['timeEndM'].setValue(this.data[day][i].end_time.split(':')[1]);
  }
  getFormData():Session{
    let session = new Session();
    session.group_id = this.id.toString();
    session.course_id = this.sessionForm.controls['course_id'].value;
    session.teacher_id = this.sessionForm.controls['teacher_id'].value;
    session.classroom_id = this.sessionForm.controls['classroom_id'].value;
    session.day = this.sessionForm.controls['day'].value;
    session.type = this.sessionForm.controls['type'].value;
    session.start_time = this.sessionForm.controls['timeStartH'].value + ':' + this.sessionForm.controls['timeStartM'].value;
    session.end_time = this.sessionForm.controls['timeEndH'].value + ':' + this.sessionForm.controls['timeEndM'].value;
    return session;
  }
}
