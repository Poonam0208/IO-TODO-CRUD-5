import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../module/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodo !: Array<Itodo>
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
  @Output() EmitEditTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor(
    private _Dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  TrakByTodoId(index : number , todo : Itodo){
    return todo.todoId
  }

  onRemoveTodo(RemoveId : string){
    //  this.emitRemoveId.emit(RemoveId)

    let config = new MatDialogConfig()
    config.width  = '400px'
    config.disableClose = true
    config.data = `Are you sure? you want to Remove TodoItem With id ${RemoveId}`
   let MatDialogRef = this._Dialog.open(GetConfirmComponent, config)
    MatDialogRef.afterClosed()
        .subscribe((getConfirm : boolean)=>{
          if(getConfirm === true){
             this.emitRemoveId.emit(RemoveId)
          }
        })
  }

  onEditTodo(EditTodo : Itodo){
      console.log(EditTodo)
      this.EmitEditTodo.emit(EditTodo)
  }
}
