import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { flush } from '@angular/core/testing';
import { Itodo } from '../../module/todo';
import { UuidServices } from '../../services/uuid.services';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  isInEditMode : boolean = false

  @ViewChild('todoItem') todoItem !: ElementRef;
  @ViewChild('isComplted') isComplted !: ElementRef;

  @Output() emitNewTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Input() getEditObj !: Itodo
  @Output() emitUpdateTodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['getEditObj'].currentValue){
      this.isInEditMode = true
      this.todoItem.nativeElement.value = this.getEditObj.todoItem
      this.isComplted.nativeElement.value = this.getEditObj.isComplted
    }
  }

  constructor(
    private _Uuid : UuidServices
  ) { }

  ngOnInit(): void {
  }

  OnTodoAdd(){
     let NEW_TODO: Itodo = {
       todoItem : this.todoItem.nativeElement.value,
       isComplted : this.isComplted.nativeElement.value === 'true' ? true: false,
       todoId : this._Uuid.uuid()
     }
     console.log(NEW_TODO)
     this.emitNewTodo.emit(NEW_TODO);
     this.todoItem.nativeElement.value = '';
     this.isComplted.nativeElement.value = true

  }

  onUpdateTodo(){
    let UPDATE_OBJ : Itodo ={
      todoItem : this.todoItem.nativeElement.value,
      isComplted : this.isComplted.nativeElement.value,
      todoId : this.getEditObj.todoId
    }
    console.log(UPDATE_OBJ)
    this.emitUpdateTodo.emit(UPDATE_OBJ)
    this.todoItem.nativeElement.value = '',
    this.todoItem.nativeElement.value = ''
    
  }

}
