import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentTimetableComponent } from './timetable/student-timetable/student-timetable.component';
import { AdminTimetableComponent } from './timetable/admin-timetable/admin-timetable.component';
import { AdminComponent } from './admin/admin.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {
    path:'admin',
    title:'Admin',
    component:AdminComponent,
    canActivate:[AuthGuard],
    children: [
      {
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
