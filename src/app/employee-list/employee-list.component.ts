import { Component, OnInit } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeServiceService } from '../employee-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {

  employees : Employee[];

  constructor(private employeeService : EmployeeServiceService, private router : Router) { }

  ngOnInit(): void {
    this.getEmployees();
  }

  private getEmployees() {
    this.employeeService.getAllEmployees().subscribe(data => {
      this.employees = data;
    })
  }

  updateEmployee(id : number){
    this.router.navigate(['update-employee', id]);
  }

  deleteEmployee(id : number){
    this.employeeService.deleteEmployee(id).subscribe(data=>{
      console.log(" d l t", data);
      this.getEmployees();
    })
  }
}
