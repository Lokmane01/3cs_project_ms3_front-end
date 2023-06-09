import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentTimetableComponent } from './ms3/student-timetable/student-timetable.component';
import { AdminTimetableComponent } from './ms3/admin-timetable/admin-timetable.component';
import { AdminComponent } from './admin/admin.component';
import { AuthGuard } from './auth.guard';
import { TeacherComponent } from './teacher/teacher.component';
import { StudentComponent } from './student/student.component';
import { TeacherTimetableComponent } from './ms3/teacher-timetable/teacher-timetable.component';
import { StudentAbsenceComponent } from './ms3/student-absence/student-absence.component';
import { TeacherAbsenceComponent } from './ms3/teacher-absence/teacher-absence.component';
import { AdminClassroomsComponent } from './ms3/admin-classrooms/admin-classrooms.component';
import { AdminEventsComponent } from './ms3/admin-events/admin-events.component';
import { StudentEventsComponent } from './ms3/student-events/student-events.component';
import { AdminAbsenceComponent } from './ms3/admin-absence/admin-absence.component';

const routes: Routes = [
  {
    path:"student",
    title:"student",
    component:StudentComponent,
    children: [
      {
        title:'Student timetable',
        path:'timetable',
        pathMatch:'full',
        component:StudentTimetableComponent
      },
      {
        title:'Student absences',
        path:'absences',
        pathMatch:'full',
        component:StudentAbsenceComponent
      },
      {
        title:'Student events',
        path:'events',
        component:StudentEventsComponent
      }
    ]
  },
  {
    path:"teacher",
    title:"Teacher",
    component:TeacherComponent,
    children: [
      {
        title:'Teacher timetable',
        path:'timetable',
        pathMatch:'full',
        component:TeacherTimetableComponent
      },
      {
        title:'Teacher absences',
        path:'absences',
        pathMatch:'full',
        component:TeacherAbsenceComponent
      }
    ]
  },
  {
    path:'admin',
    title:'Admin',
    component:AdminComponent,
    canActivate:[AuthGuard],
    children: [
      {
        title:'Admin timetable',
        path:'timetable',
        pathMatch:'full',
        component:AdminTimetableComponent
      },/*
      {
        title:'Admin timetable',
        path:'timetable/:id',
        component:AdminTimetableComponent
      },*/
      {
        title:'Admin classrooms',
        path:'classrooms',
        component:AdminClassroomsComponent
      },
      {
        title:'Admin events',
        path:'events',
        component:AdminEventsComponent
      },
      {
        title:'Admin absences',
        path:'absences',
        pathMatch:'full',
        component:AdminAbsenceComponent
      }
    ]
  },
  {path:'user',component:StudentTimetableComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
