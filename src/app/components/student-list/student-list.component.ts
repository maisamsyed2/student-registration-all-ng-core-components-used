import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit, OnDestroy {
  students: Student[] = [];
  private sub!: Subscription;

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.studentService.students$.subscribe(list => this.students = list);
  }

  edit(student: Student) {
    this.studentService.setEditing(student);
    this.router.navigate(['/add']);
  }

  remove(id?: number) {
    if (!id) return;
    if (confirm('Delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}