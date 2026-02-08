import { Component } from '@angular/core';
import { Title } from './title/title';
import { ExpenseList } from "./features/expenses/components/expense-list/expense-list";


@Component({
  selector: 'app-root',
  imports: [Title, ExpenseList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title : string = 'my app';
}
