import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnDestroy {
  student: Student = { name: '', email: '', course: '' };
  private sub!: Subscription;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.sub = this.studentService.edit$.subscribe(s => {
      if (s) this.student = { ...s };
      else this.reset();
    });
  }

  onSubmit(form: any) {
    if (form.invalid) return;

    if (this.student.id) {
      this.studentService.updateStudent(this.student);
    } else {
      this.studentService.addStudent(this.student);
    }

    this.studentService.setEditing(null);
    this.reset();
    form.resetForm();
  }

  cancelEdit() {
    this.studentService.setEditing(null);
    this.reset();
  }

  reset() {
    this.student = { name: '', email: '', course: '' };
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}