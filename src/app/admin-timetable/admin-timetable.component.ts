import { Component, OnInit  } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-timetable',
  templateUrl: './admin-timetable.component.html',
  styleUrls: ['./admin-timetable.component.css']
})
export class AdminTimetableComponent implements OnInit{
  table = "";
  constructor(private route:ActivatedRoute, private timetablse:TimetableService){}
  ngOnInit() {
    this.get();
  }
  get() {
    this.timetablse.getTimetableByGroup(this.route.snapshot.params['id']).subscribe((ts)=>{

      console.log(ts);
    })
  }
}
