import { Injectable } from '@angular/core';
import { Istd, IstdRes } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  editTodosub$:Subject<Istd>=new Subject()
  StudentArr: Array<Istd> = [
    {
      fname: 'jhon',
      lname: 'doe',
      email: 'jhondoe@gmail.com',
      stdid: '11233'
    },
    {
      fname: 'Angular',
      lname: 'java',
      email: 'Angularjava@gmail.com',
      stdid: '112533'
    },
    {
      fname: 'datta',
      lname: 'sagare',
      email: 'ds@gmail.com',
      stdid: '112534'
    },
    {
      fname: 'arjun',
      lname: 'chavan',
      email: 'arjunchavangmail.com',
      stdid: '112535'
    }
  ]
  constructor() { }

  fetchstd(): Observable<Istd[]> {
    return of(this.StudentArr)
  }

  createstd(std: Istd): Observable<IstdRes>{
    this.StudentArr.push(std)
    let res = {
      msg: `new todo item ${std.fname} is added successfully!!!`,
      data: std
    }
    return of(res)
  }

 removestd(remove:string): Observable<IstdRes> {
  let get_index = this.StudentArr.findIndex(t => t.stdid === remove);
  let removestd = this.StudentArr.splice(get_index, 1);

  return of({
    msg: `The student ${removestd[0].fname} is removed successfully!!!`,
    data: removestd[0]
  });
}

  updatestd(edit:Istd):Observable<IstdRes>{
     let get_index=this.StudentArr.findIndex(t=>t.stdid===edit.stdid)
     this.StudentArr[get_index]=edit
     
     return of({
      msg:`the student ${edit.fname} is updated successfully!!!`,
      data:edit
     })

  }

}
