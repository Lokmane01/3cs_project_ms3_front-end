import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminTimetableComponent } from './admin-timetable/admin-timetable.component';
import { StudentTimetableComponent } from './student-timetable/student-timetable.component';
import { FormsModule } from '@angular/forms';
import { TeacherTimetableComponent } from './teacher-timetable/teacher-timetable.component';
import { StudentAbsenceComponent } from './student-absence/student-absence.component';
import { TeacherAbsenceComponent } from './teacher-absence/teacher-absence.component';
import { AdminEventComponent } from './admin-event/admin-event.component';




@NgModule({
  declarations: [
    AdminTimetableComponent,
    StudentTimetableComponent,
    TeacherTimetableComponent,
    StudentAbsenceComponent,
    TeacherAbsenceComponent,
    AdminEventComponent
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
export class MS3 { }
