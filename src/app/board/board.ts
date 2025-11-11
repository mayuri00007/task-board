import { Component } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  template: `
    <div class="container">
      <div class="column" cdkDropList [cdkDropListData]="todo" (cdkDropListDropped)="drop($event)">
        <h3>To Do</h3>
        <div *ngFor="let task of todo" class="task" cdkDrag>{{ task }}</div>
      </div>

      <div class="column" cdkDropList [cdkDropListData]="inProgress" (cdkDropListDropped)="drop($event)">
        <h3>In Progress</h3>
        <div *ngFor="let task of inProgress" class="task" cdkDrag>{{ task }}</div>
      </div>

      <div class="column" cdkDropList [cdkDropListData]="done" (cdkDropListDropped)="drop($event)">
        <h3>Done</h3>
        <div *ngFor="let task of done" class="task" cdkDrag>{{ task }}</div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      display: flex;
      justify-content: space-around;
      margin-top: 30px;
    }
    .column {
      width: 30%;
      background: #f5f5f5;
      padding: 15px;
      border-radius: 10px;
      min-height: 300px;
    }
    .task {
      background: white;
      margin: 8px 0;
      padding: 10px;
      border-radius: 6px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.2);
      cursor: move;
    }
    h3 {
      text-align: center;
      color: #333;
    }
  `]
})
export class BoardComponent {
  todo = ['Task 1', 'Task 2', 'Task 3'];
  inProgress = ['Task 4'];
  done = ['Task 5'];

  drop(event: CdkDragDrop<string[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }
}
