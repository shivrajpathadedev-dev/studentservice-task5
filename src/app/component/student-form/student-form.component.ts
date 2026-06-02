import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/model/student';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { StudentService } from 'src/app/service/student.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  stdArr:Array<Istd>=[]
  editstd!:Istd
  @ViewChild('studentForm') studentForm!:NgForm
isInEditMode:boolean=false
  constructor(
    private _snackbar:SnackbarService,
    private _stdservice:StudentService
  ) { }

  ngOnInit(): void {
    this.onedit()
  }

  OnSubmit(){
    if(this.studentForm.valid){
      let add_obj:Istd={
        ...this.studentForm.value,
        stdid:Date.now().toString()
      }
      this._stdservice.createstd(add_obj)
      .subscribe({
        next:data=>{
          this.studentForm.reset()
          this._snackbar.opensnackbar(data.msg)  
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
  }

  onedit(){
    this._stdservice.editTodosub$.subscribe({
      next:data=>{
        this.editstd=data
        this.isInEditMode=true
        this.studentForm.form.patchValue(data)
      }
    })
  }
  
  OnUpdateStd(){
    if(this.studentForm.valid){
      let upd_obj={
        ...this.studentForm.value,
        stdid:this.editstd.stdid
      }
      this._stdservice.updatestd(upd_obj)
      this.studentForm.reset()
      this.isInEditMode=false
    }
  }

}
