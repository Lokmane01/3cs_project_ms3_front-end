import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminTimetableComponent } from './admin-timetable/admin-timetable.component';
import { StudentTimetableComponent } from './student-timetable/student-timetable.component';
import { FormsModule } from '@angular/forms';




@NgModule({
  declarations: [
    AdminTimetableComponent,
    StudentTimetableComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    AdminTimetableComponent,
    StudentTimetableComponent
  ]
})
export class TimetableModule { }
