import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { StudentService } from 'src/app/service/student.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { Istd } from 'src/app/model/student';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
  editstd!:Istd
stdArr:Array<Istd>=[]
  constructor(
    private _snackbar:SnackbarService,
    private _stdservice:StudentService,
    private  _matDialoog:MatDialog,
  ) { }

  ngOnInit(): void {
    this._stdservice.fetchstd()
    .subscribe({
      next:data=>{
        this.stdArr=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

OnRemoveStd(removestd:string){
   let matconfig=new MatDialogConfig()
   matconfig.width='400px',
   matconfig.disableClose=true,
   matconfig.data=`Are you sure do you want to remove this student!!!`
   let newconfig=this._matDialoog.open(GetConfirmComponent,matconfig)
   newconfig.afterClosed()
   .subscribe(res=>{
    if(res){
      this._stdservice.removestd(removestd)
      .subscribe({
        next:data=>{
          this._snackbar.opensnackbar(data.msg)
        },
        error:err=>{
          this._snackbar.opensnackbar(err)
        }
      })
    }
   })
  }

  OnEditStd(edit:Istd){
     this._stdservice.editTodosub$.next(edit)
  }

  

}
