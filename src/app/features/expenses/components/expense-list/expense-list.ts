import { Component } from '@angular/core';
import { Expense } from '../../models/expense.model';
import { ExpenseCard } from "../expense-card/expense-card";
import { ExpenseForm } from '../expense-form/expense-form';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseCard, ExpenseForm],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css',
})
export class ExpenseList {
  expences : Array<Expense> = [
    {
      title: "Groceries",
      type: "Food",
      price: 45.90,
      date: "2026-02-08"
    },
    {
      title: "Internet bill",
      type: "Utilities",
      price: 25.00,
      date: "2026-02-05"
    },
    {
      title: "Bus ticket",
      type: "Transport",
      price: 1.20,
      date: "2026-02-04"
    },
    {
      title: "Coffee",
      type: "Food",
      price: 2.50,
      date: "2026-02-03"
    },
    {
      title: "Gym membership",
      type: "Health",
      price: 15.00,
      date: "2026-02-01"
    }
  ];

  addExpense(expense: Expense) {
    this.expences.push(expense);
  }
}
