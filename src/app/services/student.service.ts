import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private storageKey = 'students';
  private studentsSubject = new BehaviorSubject<Student[]>(this.load());
  students$ = this.studentsSubject.asObservable();

  private editSubject = new BehaviorSubject<Student | null>(null);
  edit$ = this.editSubject.asObservable();

  private load(): Student[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }

  private save(students: Student[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(students));
    this.studentsSubject.next(students);
  }

  addStudent(student: Student) {
    const students = [...this.studentsSubject.value];
    student.id = new Date().getTime();
    students.push({ ...student });
    this.save(students);
  }

  updateStudent(updated: Student) {
    const students = this.studentsSubject.value.map(s => s.id === updated.id ? { ...updated } : s);
    this.save(students);
  }

  deleteStudent(id?: number) {
    if (id === undefined) return;
    const students = this.studentsSubject.value.filter(s => s.id !== id);
    this.save(students);
  }

  setEditing(student: Student | null) {
    this.editSubject.next(student ? { ...student } : null);
  }
}