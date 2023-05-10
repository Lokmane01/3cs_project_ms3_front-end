import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentTimetableComponent } from './timetable/student-timetable/student-timetable.component';
import { AdminTimetableComponent } from './timetable/admin-timetable/admin-timetable.component';
import { AdminComponent } from './admin/admin.component';
import { AuthGuard } from './auth.guard';
import { TeacherComponent } from './teacher/teacher.component';
import { StudentComponent } from './student/student.component';

const routes: Routes = [
  {
    path:"teacher",
    title:"teacher",
    component:TeacherComponent
  },
  {
    path:"student",
    title:"student",
    component:StudentComponent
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
