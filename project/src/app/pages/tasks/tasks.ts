import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],
  templateUrl: './tasks.html',
  styleUrls: ['./tasks.css'],
})
export class TasksComponent {
  searchTerm = '';
  selectedTask: any = null;
  taskForm: FormGroup;

  tasks = [
    {
      id: 1,
      taskName: 'Fix login bug',
      assignedTo: 'John Doe',
      status: 'In Progress',
      dueDate: '2026-05-03',
    },
    {
      id: 2,
      taskName: 'Design dashboard UI',
      assignedTo: 'Emma',
      status: 'Review',
      dueDate: '2026-05-10',
    },
    {
      id: 3,
      taskName: 'Validate reports',
      assignedTo: 'Oliver',
      status: 'Pending',
      dueDate: '2026-05-15',
    },
  ];

  displayedColumns = ['taskName', 'assignedTo', 'status', 'dueDate', 'actions'];

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      taskName: ['', Validators.required],
      assignedTo: ['', Validators.required],
      status: ['', Validators.required],
      dueDate: ['', Validators.required],
    });
  }

  get filteredTasks() {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      return this.tasks;
    }

    return this.tasks.filter((task) => {
      return (
        task.taskName.toLowerCase().includes(term) ||
        task.assignedTo.toLowerCase().includes(term) ||
        task.status.toLowerCase().includes(term) ||
        task.dueDate.toLowerCase().includes(term)
      );
    });
  }

  editTask(task: any) {
    this.selectedTask = { ...task };
    this.taskForm.patchValue(this.selectedTask);
  }

  saveTask() {
    if (!this.taskForm.valid || !this.selectedTask) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const updated = { ...this.selectedTask, ...this.taskForm.value };
    this.tasks = this.tasks.map((item) => (item.id === updated.id ? updated : item));
    this.selectedTask = null;
    this.taskForm.reset();
  }

  cancelEdit() {
    this.selectedTask = null;
    this.taskForm.reset();
  }

  deleteTask(task: any) {
    const confirmed = confirm(`Delete task ${task.taskName}?`);
    if (!confirmed) {
      return;
    }

    this.tasks = this.tasks.filter((item) => item.id !== task.id);
    if (this.selectedTask?.id === task.id) {
      this.cancelEdit();
    }
  }
}
