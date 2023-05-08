import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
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
  id: number = -1;
  sessionID!:string;

  @ViewChild('sessionForm') sessionForm!: NgForm;
  showModal: boolean = false;
  ModalAdd:boolean = true;
  constructor(private route: ActivatedRoute, private router: Router, private changeDetection: ChangeDetectorRef, private timetableService: TimetableService) { }
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    if (this.id > 0)
      this.get(this.id);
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
  }
  showEditModal(id:string,day:number){
    this.sessionID = id
    this.ModalAdd = false
    this.showModal = true
    let i = this.data[day].findIndex((item:any) => { return item._id==id })
    
    this.sessionForm.controls['course_id'].setValue(this.data[day][i].course_id);
    this.sessionForm.controls['teacher_id'].setValue(this.data[day][i].teacher_id);
    this.sessionForm.controls['day'].setValue(this.data[day][i].day);
    this.sessionForm.controls['type'].setValue(this.data[day][i].type);
    this.sessionForm.controls['timeStartH'].setValue(this.data[day][i].start_time.split(':')[0])
    this.sessionForm.controls['timeStartM'].setValue(this.data[day][i].start_time.split(':')[1]);
    this.sessionForm.controls['timeEndH'].setValue(this.data[day][i].end_time.split(':')[0])
    this.sessionForm.controls['timeEndM'].setValue(this.data[day][i].end_time.split(':')[1]);
  }
  delete(id:string){
    this.timetableService.deleteSession(id).subscribe(()=>{
      this.get(this.id)
    })
  }
  getFormData():Session{
    let session = new Session();
    session.group_id = this.id.toString();
    session.course_id = this.sessionForm.controls['course_id'].value;
    session.teacher_id = this.sessionForm.controls['teacher_id'].value;
    session.day = this.sessionForm.controls['day'].value;
    session.type = this.sessionForm.controls['type'].value;
    session.start_time = this.sessionForm.controls['timeStartH'].value + ':' + this.sessionForm.controls['timeStartM'].value;
    session.end_time = this.sessionForm.controls['timeEndH'].value + ':' + this.sessionForm.controls['timeEndM'].value;
    return session;
  }
  edit(){
    let session = this.getFormData();
    this.timetableService.editSession(this.sessionID,session).subscribe((err)=>{
      this.hide()
      this.sessionForm.reset()
      this.get(this.id)
      console.log(err)
    })
  }
  save() {
    let session =this.getFormData();
    this.timetableService.addSession(session).subscribe((err) => {
      this.hide()
      this.sessionForm.reset()
      this.get(this.id)
    })
  }
  get(id: number) {
    this.data = [];
    this.times = [];
    this.days = [];
    this.timetableService.getTimetableByGroup(id).subscribe((data: any) => {
      data.sort(this.compare2);
      for (let i in data) {
        let o = { "start_time": data[i].start_time, "end_time": data[i].end_time };
        let n = this.times.filter(item => {return item.start_time == o.start_time && item.end_time == o.end_time}).length;
        if ( n==0 && this.times.length> 0) {
            let lastItem = this.times[this.times.length - 1];
            if (o.start_time < lastItem.end_time) {
              this.times.splice(this.times.length - 1, 1);
              if (o.start_time > lastItem.start_time)
                this.times.push({ "start_time": lastItem.start_time, "end_time": o.start_time });
              this.times.push({ "start_time": o.start_time, "end_time": lastItem.end_time });
              if (o.end_time > lastItem.end_time)
                this.times.push({ "start_time": lastItem.end_time, "end_time": o.end_time });
              else if (o.end_time < lastItem.end_time)
                this.times.push({ "start_time": o.end_time, "end_time": lastItem.end_time });
            } else
              this.times.push(o);
        } else if (n == 0)
          this.times.push(o);
      
      if (!this.days.includes(data[i].day)) {
        this.days.push(data[i].day);
        this.data[data[i].day] = [];
      }
    }
      this.days.sort();
    data.sort(this.compare);
    for (let i in data) {
      let j = this.times.findIndex(item => { return item.start_time == data[i].start_time });
      data[i].colspan = 1;
      while (data[i].end_time != this.times[j].end_time) {
        data[i].colspan += 1;
        j += 1;
      }
      this.data[data[i].day].push(data[i]);
    }
    let j = this.times.length;
    for (let a in this.data) {
      let daySessions = this.data[a];
      let j2 = daySessions.length;
      let k = 0;
      let i = 0;
      while (i < j && k < j2) {
        if (this.times[i].start_time == daySessions[k].start_time) {
          i += daySessions[k].colspan;
          k++;
        } else {
          let v = { "colspan": 0, "start_time": this.times[i].start_time, "end_time": this.times[i].end_time };
          while (this.times[i].start_time != daySessions[k].start_time && i < j) {
            v.colspan += 1;
            v.end_time = this.times[i].end_time;
            i++;
          }
          daySessions.push(v);
        }
        if (daySessions.length == k)
          break;
      }
      daySessions.sort(this.compare2);
      if (daySessions[daySessions.length - 1].end_time != this.times[this.times.length - 1].end_time) {
        let j = this.times.findIndex(item => { return item.end_time == daySessions[daySessions.length - 1].end_time })
        daySessions.push({ "colspan": this.times.length - j - 1 });
      }
    }
    this.changeDetection.detectChanges();
  })
}
compare(a: any, b: any): Number {
  if (a.day > b.day || (a.day == b.day && a.start_time > b.start_time) || (a.day == b.day && a.start_time == b.start_time && a.end_time > b.end_time))
    return 1;
  else if (a.day < b.day || (a.day == b.day && a.start_time < b.start_time) || (a.day == b.day && a.start_time == b.start_time && a.end_time < b.end_time))
    return -1;
  else
    return 0;
}
compare2(a: any, b: any): Number {
  if (a.start_time > b.start_time || (a.day == b.day && a.start_time == b.start_time && a.end_time > b.end_time))
    return 1;
  else if (a.start_time < b.start_time || (a.day == b.day && a.start_time == b.start_time && a.end_time < b.end_time))
    return -1;
  else
    return 0;
}
}
