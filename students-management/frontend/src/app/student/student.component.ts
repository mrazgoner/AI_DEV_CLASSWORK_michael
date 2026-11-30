import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Students } from '../students.service';
import { Student } from '../../../shared/models/student.model';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-student',
  styleUrl: './student.component.scss',
  templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
   private studentsService = inject(Students);

   students: Student[] = [];

    ngOnInit(): void {
        this.studentsService.getStudents().subscribe(data => {
            this.students = data;
        });
    }
}

