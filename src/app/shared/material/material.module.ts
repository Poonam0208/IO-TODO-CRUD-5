import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import{MatIconModule}from '@angular/material/icon'
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';

let MatArr = [

    MatButtonModule,
    MatCardModule,
    MatIconModule, 
    MatSnackBarModule,
    MatDialogModule,
    MatCheckboxModule
]


@NgModule({
    declarations : [],
    imports : [CommonModule, ...MatArr],
    exports : [...MatArr]
})

export class MatMaterial{

}