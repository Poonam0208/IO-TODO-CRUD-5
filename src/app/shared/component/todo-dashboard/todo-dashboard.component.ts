import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../module/todo';
import { SnackBarServices } from '../../services/snackBar.services';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  TodoArr: Array<Itodo>  = [
    {
      todoItem: 'Angular',
      todoId: '123',
      isComplted: true
    },

    {
      todoItem: 'TypeScript',
      todoId: '124',
      isComplted: false
    },

    {
      todoItem: 'JavaScript',
      todoId: '125',
      isComplted: true
    }
  ]

  getEditObj !: Itodo
  constructor(
     private _snackBar : SnackBarServices
  ) { }

  ngOnInit(): void {
  }

  getNewTodo(todo : Itodo){
     this.TodoArr.push(todo)
     this._snackBar.OpenSnackBar(`The todoItem with id ${todo.todoId} is Addedd successfully !!!`)

  }

  getRemoveId(removeId : string){
       let GET_INDEX = this.TodoArr.findIndex(t => t.todoId === removeId)
       let REMOVETodo = this.TodoArr.splice(GET_INDEX,1)

       this._snackBar.OpenSnackBar(`The Todo Item with Id ${REMOVETodo[0].todoId} is Removed Successfully !!!`)
  }

  getEditTodo(Todo : Itodo){
    this.getEditObj = Todo
  }

  getUpdateTodo(UpdateTodo : Itodo){
    let GET_INDEX = this.TodoArr.findIndex(t => t.todoId === UpdateTodo.todoId)
    this.TodoArr[GET_INDEX] = UpdateTodo

    this._snackBar.OpenSnackBar(`The Todo Item With Id ${UpdateTodo.todoId} is Updated Successfully !!!`)
  }
}
