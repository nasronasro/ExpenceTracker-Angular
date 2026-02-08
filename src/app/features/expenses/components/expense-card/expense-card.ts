import { Component, Input } from '@angular/core';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-card',
  imports: [],
  templateUrl: './expense-card.html',
  styleUrl: './expense-card.css',
})
export class ExpenseCard {
  @Input() expense: Expense  = {
    title: '',
    type: '',
    price: 0,
    date: ''
  };
}
