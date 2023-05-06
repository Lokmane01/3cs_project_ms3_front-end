import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminTimetableComponent } from './admin-timetable/admin-timetable.component';
import { StudentTimetableComponent } from './student-timetable/student-timetable.component';



@NgModule({
  declarations: [
    AdminTimetableComponent,
    StudentTimetableComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    AdminTimetableComponent,
    StudentTimetableComponent
  ]
})
export class TimetableModule { }
