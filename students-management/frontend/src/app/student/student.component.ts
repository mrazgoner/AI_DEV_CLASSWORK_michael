import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentsService } from '../students.service';
import { Student } from '../../../../shared/models/student.model';

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: 'app-student',
  styleUrls: ['./student.component.scss'],
  templateUrl: './student.component.html',
})
export class StudentComponent implements OnInit {
   private studentsService = inject(StudentsService);

   students = signal<Student[]>([]);

    ngOnInit(): void {
        this.studentsService.getStudents().subscribe(data => {
            this.students.set(data);
        });
    }
}

