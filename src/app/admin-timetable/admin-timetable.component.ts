import { Component, OnInit  } from '@angular/core';
import { TimetableService } from '../services/timetable.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-timetable',
  templateUrl: './admin-timetable.component.html',
  styleUrls: ['./admin-timetable.component.css']
})
export class AdminTimetableComponent implements OnInit{
  daysOfWeek : String[] = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  table = "";
  times : any[] = [];
  days :number[] = [];
  constructor(private route:ActivatedRoute, private timetable:TimetableService){}
  ngOnInit() {
    this.get();
  }
  get() {
    this.timetable.getTimetableByGroup(this.route.snapshot.params['id']).subscribe((data:any)=>{
      //const mapped = Object.keys(obj).map(key => ({type: key, value: obj[key]}));
      data.sort(this.compare2);
      //this.times = [];
      for(let i in data){
        let o ={"start_time":data[i].start_time,"end_time":data[i].end_time};
        if(this.times.filter(item=>{return item.start_time == o.start_time && item.end_time == o.end_time}).length==0){
          if(this.times.length>0){
            let lastItem = this.times[this.times.length-1];
            if(o.start_time<lastItem.end_time){
              this.times.splice(this.times.length-1,1);
              if(o.start_time>lastItem.start_time)
                this.times.push({"start_time":lastItem.start_time,"end_time":o.start_time});
              this.times.push({"start_time":o.start_time,"end_time":lastItem.end_time});
              if(o.end_time>lastItem.end_time)
                this.times.push({"start_time":lastItem.end_time,"end_time":o.end_time});
              else if(o.end_time<lastItem.end_time)
                this.times.push({"start_time":o.end_time,"end_time":lastItem.end_time});
            }else
              this.times.push(o);
          }else
            this.times.push(o);
        }
        if(!this.days.includes(data[i].day))
          this.days.push(data[i].day);
      }
      this.table += "<thead><tr><th>10</th></tr>";
      this.table += "</thead>";
      console.log(this.times);
      console.log(this.days);
      console.log(data);
    })
  }
  compare( a:any, b:any ): Number {
    if(a.day>b.day || (a.day==b.day && a.start_time>b.start_time) || (a.day==b.day && a.start_time==b.start_time && a.end_time>b.end_time))
      return 1;
    else if(a.day<b.day || (a.day==b.day && a.start_time<b.start_time) || (a.day==b.day && a.start_time==b.start_time && a.end_time<b.end_time))
      return -1;
    else
      return 0;
  }
  compare2( a:any, b:any ): Number {
    if(a.start_time>b.start_time|| (a.day==b.day && a.start_time==b.start_time && a.end_time>b.end_time))
      return 1;
    else if(a.start_time<b.start_time || (a.day==b.day && a.start_time==b.start_time && a.end_time<b.end_time))
      return -1;
    else
      return 0;
  }
}
