import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-expense-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css',
})
export class ExpenseForm {
 @Output() save = new EventEmitter<any>();

  expenseForm;

  constructor(private fb: FormBuilder) {  
    this.expenseForm = this.fb.nonNullable.group({
      title: '',
      type: '',
      price: 0,
      date: '',
    });
  }

  submit() {
    this.save.emit(this.expenseForm.getRawValue());
  }
}
