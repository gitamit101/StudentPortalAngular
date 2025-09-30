import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  @ViewChild('myModal') modal:ElementRef | undefined;
  studentObj:studentModel=new studentModel();
  studentList:studentModel[]=[];

ngOnInit():void
{
this.getStudentList();
}

OpenModal()
{
  const stdmodal=document.getElementById('myModal');
  if(stdmodal !=null){
    stdmodal.style.display='block';
  } 
}
closeModal()
{
  debugger
  this.studentObj=new studentModel();
  if(this.modal !=null){
this.modal.nativeElement.style.display='none';
  }
}
OnSaveForm(){
  const localData=localStorage.getItem('studentdata');
  if(localData !=null)
    {
const stdData=JSON.parse(localData);

stdData.push(this.studentObj);
this.studentObj.id=stdData.length+1;
localStorage.setItem('studentdata',JSON.stringify(stdData))
  }else{
    const newStudent=[];
    
    newStudent.push(this.studentObj);
    this.studentObj.id=1;
    localStorage.setItem('studentdata',JSON.stringify(newStudent))
  }
  this.closeModal();
  this.getStudentList();
}
OnEditStu(studentData:studentModel)
{
  this.studentObj=studentData;
  this.OpenModal();

}
getStudentList(){
  const localData=localStorage.getItem('studentdata');
  if(localData !=null){
this.studentList=JSON.parse(localData);
  }
}

OnUpdateForm(){
  const currentStudent=this.studentList.find(a=>a.id===this.studentObj.id);
  if(currentStudent != undefined){
    currentStudent.name=this.studentObj.name;
    currentStudent.mobile=this.studentObj.mobile;
    currentStudent.email=this.studentObj.email;
    currentStudent.gender=this.studentObj.gender;
    currentStudent.doj=this.studentObj.doj;
    currentStudent.address=this.studentObj.address;
    currentStudent.status=this.studentObj.status;
  }
  localStorage.setItem('studentdata',JSON.stringify(this.studentList));
  this.closeModal();
  this.getStudentList();
}
OnDeleteStu(studentData:studentModel){

const isConfirm=confirm("Are you sure want to delete this record?");
if(isConfirm){
  debugger
  const currentStudent=this.studentList.findIndex(a=>a.id===this.studentObj.id);
  this.studentList.splice(currentStudent,1);
    localStorage.setItem('studentdata',JSON.stringify(this.studentList));
}
this.getStudentList();
}
}

export class studentModel
{

  id:number
  name:string;
  mobile:string;
  email:string;
  gender:string;
  doj:string;
  address:string;
  status:boolean;

  constructor(){
    this.id=0;
    this.name='';
    this.mobile='';
    this.email='';
    this.gender='';
    this.doj='';
    this.address='';
    this.status=false;
  }
}