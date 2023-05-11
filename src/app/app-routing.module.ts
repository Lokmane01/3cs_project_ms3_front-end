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
      },
      {
        title:'Admin timetable',
        path:'timetable/:id',
        component:AdminTimetableComponent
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
