import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminTimetableComponent } from './admin-timetable/admin-timetable.component';

const routes: Routes = [
  {path:'admin/timetable/:id',component:AdminTimetableComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
