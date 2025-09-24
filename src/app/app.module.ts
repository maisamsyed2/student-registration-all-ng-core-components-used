import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { StudentFormComponent } from './components/student-form/student-form.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentService } from './services/student.service';
import { CapitalizePipe } from './pipes/capitalize.pipe';
import { UppercaseDirective } from './directives/uppercase.directive';

const routes: Routes = [
  { path: '', redirectTo: 'add', pathMatch: 'full' },
  { path: 'add', component: StudentFormComponent },
  { path: 'list', component: StudentListComponent },
  { path: '**', redirectTo: 'add' }
];

@NgModule({
  declarations: [
    AppComponent,
    StudentFormComponent,
    StudentListComponent,
    CapitalizePipe,
    UppercaseDirective
  ],
  imports: [BrowserModule, FormsModule, RouterModule.forRoot(routes)],
  providers: [StudentService],
  bootstrap: [AppComponent]
})
export class AppModule {}